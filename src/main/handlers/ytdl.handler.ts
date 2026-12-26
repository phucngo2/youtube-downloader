import { ipcMain } from "electron";
import type { VideoSummary } from "@distube/ytdl-core";
import {
  EVENT_GET_VIDEO_INFO,
  EVENT_GET_YTDL_STATUS,
  EVENT_SEARCH_YOUTUBE,
  EVENT_UPDATE_YTDL,
} from "../config";
import {
  INetworkSettings,
  IVideoInfoResponse,
  IYoutubeSearchItem,
  IYoutubeSearchResponse,
  IYtdlStatus,
} from "../types";
import {
  createYtdl,
  explainError,
  getYtdlStatus,
  mapToIVideoInfo,
  updateYtdl,
} from "../utils";

const SEARCH_RESULT_LIMIT = 20;

const mapToSearchItem = (video: VideoSummary): IYoutubeSearchItem => ({
  id: video.id,
  url: video.url,
  title: video.title,
  author: video.author.name ?? "",
  // Last thumbnail is the largest one
  thumbnailUrl: video.thumbnails[video.thumbnails.length - 1]?.url,
  lengthSeconds: video.lengthSeconds,
  viewCount: video.viewCount,
  isLive: video.isLive,
  isUpcoming: video.isUpcoming,
});

export function registerYtdlHandlers(): void {
  ipcMain.handle(
    EVENT_GET_VIDEO_INFO,
    async (
      _event,
      searchValue: string,
      network?: INetworkSettings,
    ): Promise<IVideoInfoResponse> => {
      try {
        const ytdl = await createYtdl(network);
        const videoInfo = await ytdl.getInfo(searchValue);
        return { info: mapToIVideoInfo(videoInfo) };
      } catch (e) {
        console.error("Error fetching video info:", e);
        return { info: null, error: explainError(e) };
      }
    },
  );

  ipcMain.handle(
    EVENT_SEARCH_YOUTUBE,
    async (
      _event,
      query: string,
      limit: number = SEARCH_RESULT_LIMIT,
      network?: INetworkSettings,
    ): Promise<IYoutubeSearchResponse> => {
      try {
        const ytdl = await createYtdl(network);
        const videos = await ytdl.search(query, { limit });
        return { results: videos.map(mapToSearchItem) };
      } catch (e) {
        console.error("Error searching YouTube:", e);
        return { results: [], error: explainError(e) };
      }
    },
  );

  ipcMain.handle(EVENT_GET_YTDL_STATUS, (): IYtdlStatus => getYtdlStatus());

  ipcMain.handle(EVENT_UPDATE_YTDL, (): Promise<IYtdlStatus> => updateYtdl());
}
