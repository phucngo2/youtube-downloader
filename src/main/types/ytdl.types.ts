import type { IErrorExplanation } from "./error.types";
import { Thumbnail } from "@distube/ytdl-core";

export interface IVideoFormat {
  itag: number;
  url: string;
  mimeType?: string;
  bitrate?: number;
  audioBitrate?: number;
  width?: number;
  height?: number;
  quality?: string;
  container: string;
  hasVideo: boolean;
  hasAudio: boolean;
  contentLength?: string;
  qualityLabel?: string;
  fps?: number;
  audioQuality?: string;
}

export interface IVideoInfo {
  formats: IVideoFormat[];
  videoUrl: string;
  thumbnails: readonly Thumbnail[];
  title: string;
  keywords?: readonly string[];
  embedUrl: string;
  videoId: string;
}

export interface IVideoInfoResponse {
  info: IVideoInfo | null;
  error?: IErrorExplanation;
}

export interface IYoutubeSearchItem {
  id: string;
  url: string;
  title: string;
  author: string;
  thumbnailUrl?: string;
  lengthSeconds?: number;
  viewCount?: number;
  isLive: boolean;
  isUpcoming: boolean;
}

export interface IYoutubeSearchResponse {
  results: IYoutubeSearchItem[];
  error?: IErrorExplanation;
}

export interface IYtdlStatus {
  bundledVersion: string;
  runtimeVersion?: string;
  latestVersion?: string;
  updated: boolean;
  error?: string;
}
