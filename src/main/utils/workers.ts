import { app } from "electron";
import { Worker } from "node:worker_threads";
import {
  IDownloadCancelRequest,
  IDownloadRequest,
  IRenderRequest,
  IWorkersMap,
} from "../types";
import { getPartPath } from "./download-parts";
import { tryUnlinkFile } from "./files";

class WorkersMapSingleton {
  private static instance: IWorkersMap | undefined;
  public static getInstance(): IWorkersMap {
    if (!this.instance) {
      this.instance = new Map();
    }
    return this.instance;
  }
}

// Output paths of paused downloads, so cancel can still remove their parts
const pausedSavePaths = new Map<string, string>();

// Stops the worker but keeps its part files so the download can resume later
export const pauseWorker = async (
  request: IDownloadCancelRequest,
): Promise<void> => {
  const workerKey = generateWorkerKey(request);
  const savePath = WorkersMapSingleton.getInstance().get(workerKey)?.savePath;
  await terminateWorker(workerKey);
  if (savePath) {
    pausedSavePaths.set(workerKey, savePath);
  }
};

// Stops the worker and removes everything it produced
export const cancelWorker = async (
  request: IDownloadCancelRequest,
): Promise<void> => {
  const workerKey = generateWorkerKey(request);
  const savePath =
    WorkersMapSingleton.getInstance().get(workerKey)?.savePath ??
    pausedSavePaths.get(workerKey) ??
    request.savePath;
  pausedSavePaths.delete(workerKey);
  await terminateWorker(workerKey);
  if (savePath) {
    await Promise.all([
      tryUnlinkFile(savePath),
      tryUnlinkFile(getPartPath(savePath, "video")),
      tryUnlinkFile(getPartPath(savePath, "audio")),
    ]);
  }
};

export const registerWorker = async (
  request: IDownloadRequest,
  workerPath: string,
): Promise<Worker> => {
  const workerKey = generateWorkerKey(request);

  // Clean up any existing worker before registering a new one
  await terminateWorker(workerKey);
  pausedSavePaths.delete(workerKey);

  const workerData: IRenderRequest = {
    ...request,
    isPackaged: app.isPackaged,
  };
  const worker = new Worker(workerPath, {
    workerData,
  });

  const workersMap = WorkersMapSingleton.getInstance();
  workersMap.set(workerKey, {
    worker,
    savePath: request.savePath,
  });

  worker.on("exit", () => {
    // A stale worker (paused, then replaced) must not remove its successor
    if (workersMap.get(workerKey)?.worker === worker) {
      workersMap.delete(workerKey);
    }
  });

  return worker;
};

export const cleanupWorkers = async (): Promise<void> => {
  const workersMap = WorkersMapSingleton.getInstance();
  for (const [key] of workersMap) {
    await terminateWorker(key);
  }
};

export const hasProcessingWorkers = (): boolean => {
  const workersMap = WorkersMapSingleton.getInstance();
  return workersMap.size > 0;
};

//#region Private

function generateWorkerKey(request: IDownloadCancelRequest): string {
  return `${request.videoId}-${request.itag}`;
}

async function terminateWorker(workerKey: string): Promise<void> {
  const workersMap = WorkersMapSingleton.getInstance();
  const workerMapValue = workersMap.get(workerKey);
  if (workerMapValue) {
    workersMap.delete(workerKey);
    try {
      await workerMapValue.worker.terminate();
    } catch (e) {
      console.error("Error terminating worker", e);
    }
  }
}

//#endregion
