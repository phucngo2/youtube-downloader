import {
  EVENT_OPEN_PATH,
  EVENT_OPEN_FILE_LOCATION,
  EVENT_DOWNLOAD_CANCEL,
  EVENT_DOWNLOAD_PAUSE,
} from "@main/config";
import { IDownloadCancelRequest } from "@main/types";

export const invokeOpenPathEvent = (path: string): void => {
  window.electron.ipcRenderer.invoke(EVENT_OPEN_PATH, path);
};

export const invokeOpenFileLocationEvent = (path: string): void => {
  window.electron.ipcRenderer.invoke(EVENT_OPEN_FILE_LOCATION, path);
};

export const invokePauseDownloadEvent = (
  request: IDownloadCancelRequest,
): Promise<unknown> => {
  return window.electron.ipcRenderer.invoke(EVENT_DOWNLOAD_PAUSE, request);
};

export const invokeCancelDownloadEvent = (
  request: IDownloadCancelRequest,
): Promise<unknown> => {
  return window.electron.ipcRenderer.invoke(EVENT_DOWNLOAD_CANCEL, request);
};
