import path from "node:path";
import { FileExtensions, ISavePathRequest } from "../types";
import { DEFAULT_FILE_NAME_TEMPLATE } from "../config";
import fs from "node:fs";

import pathToFfmpeg from "ffmpeg-static";
// Fix production issue of ffmpeg-static
const fixPath = (path: string): string =>
  path.replace("app.asar", "app.asar.unpacked");
export const getFfpmpegPath = (isPackaged: boolean): string => {
  if (!pathToFfmpeg || !fs.existsSync(pathToFfmpeg)) {
    const message = "FFmpeg not found!";
    console.error(message);
    throw new Error(message);
  }
  if (!isPackaged) {
    return pathToFfmpeg;
  }
  return fixPath(pathToFfmpeg);
};

export const removeIllegalCharactersFromFilename = (
  filename: string,
): string => {
  return filename.replace(/[/\\?%*:|"<>]/g, "-");
};

// Fills {title} and {id}; unknown placeholders are kept as typed
export const renderFileNameTemplate = (
  template: string,
  values: { title: string; id: string },
): string => {
  const rendered = template.replace(
    /\{(title|id)\}/g,
    (_, key: "title" | "id") => values[key],
  );
  return removeIllegalCharactersFromFilename(rendered.trim() || values.title);
};

export const getSavePath = (
  request: ISavePathRequest,
  fileExtension: FileExtensions,
): string => {
  if (request.savePath.endsWith(fileExtension)) {
    return request.savePath;
  }
  const fileName = renderFileNameTemplate(
    request.fileNameTemplate?.trim() || DEFAULT_FILE_NAME_TEMPLATE,
    { title: request.videoTitle, id: request.videoId },
  );
  return path.join(request.savePath, `${fileName}${fileExtension}`);
};

export const getSavePathMp4 = (request: ISavePathRequest): string => {
  return getSavePath(request, ".mp4");
};

export const getSavePathMp3 = (request: ISavePathRequest): string => {
  return getSavePath(request, ".mp3");
};

export const getFolderPath = (filePath: string): string => {
  const folderPathArr = filePath.split("\\");
  folderPathArr.pop();
  return folderPathArr.join("\\");
};
