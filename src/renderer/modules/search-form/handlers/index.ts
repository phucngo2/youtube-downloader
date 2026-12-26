import {
  EVENT_GET_DOWNLOADS_PATH,
  EVENT_GET_VIDEO_INFO,
  EVENT_OPEN_DIR_DIALOG,
  EVENT_OPEN_FILE_DIALOG,
  EVENT_SEARCH_YOUTUBE,
} from "@main/config";
import {
  IOpenDirDialogResult,
  IVideoInfoResponse,
  IYoutubeSearchResponse,
} from "@main/types";
import { getNetworkSettings } from "@renderer/modules/settings/utils";

export const invokeSearchEvent = async (
  searchValue: string,
): Promise<IVideoInfoResponse> => {
  const res = await window.electron.ipcRenderer.invoke(
    EVENT_GET_VIDEO_INFO,
    searchValue,
    getNetworkSettings(),
  );
  return res;
};

export const invokeSearchYoutubeEvent = async (
  query: string,
  limit: number,
): Promise<IYoutubeSearchResponse> => {
  const res = await window.electron.ipcRenderer.invoke(
    EVENT_SEARCH_YOUTUBE,
    query,
    limit,
    getNetworkSettings(),
  );
  return res;
};

export const invokeOpenFileDialog = async (): Promise<IOpenDirDialogResult> => {
  const res = await window.electron.ipcRenderer.invoke(EVENT_OPEN_FILE_DIALOG);
  return res;
};

export const invokeSavePathEvent = async (): Promise<string | null> => {
  const res = await window.electron.ipcRenderer.invoke(
    EVENT_GET_DOWNLOADS_PATH,
  );
  return res;
};

export const invokeOpenDirDialog = async (): Promise<IOpenDirDialogResult> => {
  const res = await window.electron.ipcRenderer.invoke(EVENT_OPEN_DIR_DIALOG);
  return res;
};
