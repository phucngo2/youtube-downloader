import type {
  ChooseFormatOptions,
  VideoFormat,
  VideoInfo,
  Ytdl,
} from "@distube/ytdl-core";
import childProcess from "node:child_process";
import fs from "node:fs";
import { pipeline } from "node:stream/promises";

// Each stream is written to a `.part` file so a paused or failed download can resume from its byte offset
export const getPartPath = (
  fullSavePath: string,
  kind: "video" | "audio",
): string => `${fullSavePath}.${kind}.part`;

export const getFileSize = (filePath: string): number => {
  try {
    return fs.statSync(filePath).size;
  } catch {
    return 0;
  }
};

interface DownloadPartOptions extends ChooseFormatOptions {
  ytdl: Ytdl;
  info: VideoInfo;
  partPath: string;
  expectedTotal: number;
  onBytes: (chunkBytes: number) => void;
}

export const downloadPart = async ({
  ytdl,
  info,
  partPath,
  expectedTotal,
  onBytes,
  ...formatOptions
}: DownloadPartOptions): Promise<void> => {
  const offset = getFileSize(partPath);
  if (expectedTotal > 0 && offset >= expectedTotal) return;

  const stream = ytdl.download(info, {
    ...formatOptions,
    range: offset > 0 ? { start: offset } : undefined,
    onProgress: ({ chunkBytes }) => onBytes(chunkBytes),
  });
  await pipeline(
    stream,
    fs.createWriteStream(partPath, { flags: offset > 0 ? "a" : "w" }),
  );
  if (expectedTotal > 0 && getFileSize(partPath) < expectedTotal) {
    throw new Error("The download stopped before the file was complete.");
  }
};

export const getExpectedTotal = (format: VideoFormat | undefined): number =>
  format?.contentLength ?? 0;

export const runFfmpeg = (
  pathToFfmpeg: string,
  args: string[],
): Promise<number> =>
  new Promise((resolve, reject) => {
    const ffmpegProcess = childProcess.spawn(
      pathToFfmpeg,
      ["-loglevel", "8", "-hide_banner", ...args],
      { windowsHide: true, stdio: ["ignore", "ignore", "inherit"] },
    );
    ffmpegProcess.on("error", reject);
    ffmpegProcess.on("close", (code) => resolve(code ?? 1));
  });
