import { ipcMain } from "electron";
import { EVENT_GET_VIDEO_INFO } from "../config";
import { INetworkSettings, IVideoInfo } from "../types";
import { createYtdl, mapToIVideoInfo } from "../utils";

export function registerYtdlHandlers(): void {
  ipcMain.handle(
    EVENT_GET_VIDEO_INFO,
    async (
      _event,
      searchValue: string,
      network?: INetworkSettings,
    ): Promise<IVideoInfo | null> => {
      try {
        const videoInfo = await createYtdl(network).getInfo(searchValue);
        return mapToIVideoInfo(videoInfo);
      } catch (e) {
        console.error("Error fetching video info:", e);
        return null;
      }
    },
  );
}
