import { EVENT_GET_APP_VERSION } from "@main/config";

export const invokeAppVersionEvent = async (): Promise<string> => {
  const res = await window.electron.ipcRenderer.invoke(EVENT_GET_APP_VERSION);
  return res;
};
