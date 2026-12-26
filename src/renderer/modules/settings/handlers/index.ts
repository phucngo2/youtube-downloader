import {
  EVENT_CHECK_APP_UPDATE,
  EVENT_GET_APP_VERSION,
  EVENT_GET_YTDL_STATUS,
  EVENT_UPDATE_YTDL,
} from "@main/config";
import type { IAppUpdateInfo, IYtdlStatus } from "@main/types";

export const invokeAppVersionEvent = async (): Promise<string> => {
  const res = await window.electron.ipcRenderer.invoke(EVENT_GET_APP_VERSION);
  return res;
};

// The main process only opens the release page when autoUpdate is true
export const invokeCheckAppUpdateEvent = async (
  autoUpdate: boolean,
): Promise<IAppUpdateInfo | null> => {
  return window.electron.ipcRenderer.invoke(EVENT_CHECK_APP_UPDATE, autoUpdate);
};

export const invokeYtdlStatusEvent = async (): Promise<IYtdlStatus> => {
  return window.electron.ipcRenderer.invoke(EVENT_GET_YTDL_STATUS);
};

export const invokeUpdateYtdlEvent = async (): Promise<IYtdlStatus> => {
  return window.electron.ipcRenderer.invoke(EVENT_UPDATE_YTDL);
};
