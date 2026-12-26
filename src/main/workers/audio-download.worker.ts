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
  getSavePathMp3,
  runFfmpeg,
  throttle,
  tryUnlinkFile,
} from "../utils";

const request: IRenderRequest = worker_threads.workerData;
const parentPort = worker_threads.parentPort;

const fullSavePath = getSavePathMp3(request);
const audioPartPath = getPartPath(fullSavePath, "audio");

const postResult = (result: IDownloadResult): void => {
  parentPort?.postMessage(result);
};

async function run(): Promise<void> {
  const pathToFfmpeg = getFfpmpegPath(request.isPackaged);
  const ytdl = await createYtdl(request.network);
  const info = await ytdl.getInfo(request.url);
  const format = info.formats.find((f) => f.itag === request.itag);
  const total = getExpectedTotal(format);

  const reportProgress = throttle((): void => {
    const message: IDownloadMessage = {
      downloaded: getFileSize(audioPartPath),
      total,
    };
    parentPort?.postMessage(message);
  });

  await downloadPart({
    ytdl,
    info,
    quality: request.itag,
    partPath: audioPartPath,
    expectedTotal: total,
    onBytes: reportProgress,
  });

  const code = await runFfmpeg(pathToFfmpeg, [
    "-i",
    audioPartPath,
    "-c:v",
    "copy",
    "-y",
    fullSavePath,
  ]);

  if (code !== 0) {
    await Promise.all([
      tryUnlinkFile(fullSavePath),
      tryUnlinkFile(audioPartPath),
    ]);
    throw new Error("Converting the audio to MP3 failed.");
  }

  await tryUnlinkFile(audioPartPath);
  postResult({ status: DownloadStatusEnum.Success, fullSavePath });
}

run().catch((error: unknown) => {
  console.error("Audio download failed:", error);
  const explanation = explainError(error);
  postResult({
    status: DownloadStatusEnum.Failed,
    errorTitle: explanation.title,
    errorMessage: explanation.message,
  });
});
