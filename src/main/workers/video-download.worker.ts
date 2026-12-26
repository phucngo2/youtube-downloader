import { chooseFormat } from "@distube/ytdl-core";
import worker_threads from "node:worker_threads";
import {
  DownloadStatusEnum,
  IDownloadMessage,
  IDownloadResult,
  IRenderRequest,
} from "../types";
import {
  createYtdl,
  downloadPart,
  explainError,
  getExpectedTotal,
  getFfpmpegPath,
  getFileSize,
  getPartPath,
  getSavePathMp4,
  runFfmpeg,
  throttle,
  tryUnlinkFile,
} from "../utils";

const request: IRenderRequest = worker_threads.workerData;
const parentPort = worker_threads.parentPort;

const fullSavePath = getSavePathMp4(request);
const videoPartPath = getPartPath(fullSavePath, "video");
const audioPartPath = getPartPath(fullSavePath, "audio");

const postResult = (result: IDownloadResult): void => {
  parentPort?.postMessage(result);
};

async function run(): Promise<void> {
  const pathToFfmpeg = getFfpmpegPath(request.isPackaged);
  const ytdl = await createYtdl(request.network);
  const info = await ytdl.getInfo(request.url);

  const videoFormat = info.formats.find((f) => f.itag === request.itag);
  const audioFormat = chooseFormat(info.formats, { quality: "highestaudio" });
  const videoTotal = getExpectedTotal(videoFormat);
  const audioTotal = getExpectedTotal(audioFormat);

  const reportProgress = throttle((): void => {
    // Part files already on disk count, so a resumed download starts where it stopped
    const message: IDownloadMessage = {
      downloaded: getFileSize(videoPartPath) + getFileSize(audioPartPath),
      total: videoTotal + audioTotal,
    };
    parentPort?.postMessage(message);
  });

  await Promise.all([
    downloadPart({
      ytdl,
      info,
      quality: request.itag,
      partPath: videoPartPath,
      expectedTotal: videoTotal,
      onBytes: reportProgress,
    }),
    downloadPart({
      ytdl,
      info,
      quality: "highestaudio",
      partPath: audioPartPath,
      expectedTotal: audioTotal,
      onBytes: reportProgress,
    }),
  ]);

  const code = await runFfmpeg(pathToFfmpeg, [
    "-i",
    audioPartPath,
    "-i",
    videoPartPath,
    "-map",
    "0:a",
    "-map",
    "1:v",
    "-c:v",
    "copy",
    "-y",
    fullSavePath,
  ]);

  if (code !== 0) {
    // Merge failures are not caused by the network, so restart from scratch on retry
    await Promise.all([
      tryUnlinkFile(fullSavePath),
      tryUnlinkFile(videoPartPath),
      tryUnlinkFile(audioPartPath),
    ]);
    throw new Error("Merging the video and audio failed.");
  }

  await Promise.all([
    tryUnlinkFile(videoPartPath),
    tryUnlinkFile(audioPartPath),
  ]);
  postResult({ status: DownloadStatusEnum.Success, fullSavePath });
}

run().catch((error: unknown) => {
  console.error("Video download failed:", error);
  const explanation = explainError(error);
  postResult({
    status: DownloadStatusEnum.Failed,
    errorTitle: explanation.title,
    errorMessage: explanation.message,
  });
});
