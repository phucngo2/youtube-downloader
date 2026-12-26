import { ProgressEvent } from "@distube/ytdl-core";
import childProcess from "node:child_process";
import worker_threads from "node:worker_threads";
import { Writable } from "stream";
import {
  DownloadStatus,
  DownloadStatusEnum,
  IDownloadMessage,
  IDownloadResult,
  IRenderRequest,
} from "../types";
import { createYtdl, getFfpmpegPath, getSavePathMp4, throttle } from "../utils";

const request: IRenderRequest = worker_threads.workerData;
const parentPort = worker_threads.parentPort;

const pathToFfmpeg = getFfpmpegPath(request.isPackaged);

const ytdl = createYtdl(request.network);

// Look the video up once; both streams reuse this info instead of re-fetching it
const info = await ytdl.getInfo(request.url);

// Send current loading state to renderer
const videoStream = ytdl.download(info, {
  quality: request.itag,
  onProgress: throttle(({ downloaded, total }: ProgressEvent) => {
    const message: IDownloadMessage = {
      downloaded,
      total: total ?? 0,
    };
    parentPort?.postMessage(message);
  }),
});

const fullSavePath = getSavePathMp4(request);

const audioStream = ytdl.download(info, {
  quality: "highestaudio",
});

const ffmpegProcess = childProcess.spawn(
  pathToFfmpeg,
  [
    // Remove ffmpeg's console spamming
    "-loglevel",
    "8",
    "-hide_banner",
    // Redirect/Enable progress messages
    //"-progress",
    //"pipe:2",
    // Set inputs
    "-i",
    "pipe:3",
    "-i",
    "pipe:4",
    // Map audio & video from streams
    "-map",
    "0:a",
    "-map",
    "1:v",
    // Keep encoding
    "-c:v",
    "copy",
    // Override existing file
    "-y",
    // Define output file
    fullSavePath,
  ],
  {
    windowsHide: true,
    stdio: [
      /* Standard: stdin, stdout, stderr */
      "inherit",
      "inherit",
      "inherit",
      /* Custom: pipe:3, pipe:4, pipe:5 */
      "pipe",
      "pipe",
      "pipe",
    ],
  },
);

audioStream.pipe(ffmpegProcess.stdio[3] as Writable);
videoStream.pipe(ffmpegProcess.stdio[4] as Writable);

// On close ffmpeg process
ffmpegProcess.on("close", (code) => {
  const status: DownloadStatus =
    code === 0 ? DownloadStatusEnum.Success : DownloadStatusEnum.Failed;
  const result: IDownloadResult = {
    status,
    fullSavePath,
  };
  parentPort?.postMessage(result);
});
