import { Ytdl } from "@distube/ytdl-core";
import { ipcMain } from "electron";
import { EVENT_GET_VIDEO_INFO } from "../config";
import { IVideoInfo } from "../types";
import { mapToIVideoInfo } from "../utils";

const ytdl = new Ytdl();

export function registerYtdlHandlers() {
  ipcMain.handle(
    EVENT_GET_VIDEO_INFO,
    async (_event, searchValue): Promise<IVideoInfo | null> => {
      try {
        const videoInfo = await ytdl.getInfo(searchValue);
        return mapToIVideoInfo(videoInfo);
      } catch (e) {
        console.error("Error fetching video info:", e);
        return null;
      }
    },
  );
}
