import type { INetworkSettings } from "./network.types";

export interface IDownloadRequest {
  url: string;
  itag: number;
  savePath: string;
  videoTitle: string;
  videoId: string;
  fileNameTemplate?: string;
  network?: INetworkSettings;
}

export interface IRenderRequest extends IDownloadRequest {
  isPackaged: boolean;
}

export interface IDownloadMessage {
  downloaded: number;
  total: number;
}

export const DownloadStatusEnum = {
  Success: "Success",
  Failed: "Failed",
  Pending: "Pending",
  Downloading: "Downloading",
  Paused: "Paused",
} as const;

export type DownloadStatus =
  (typeof DownloadStatusEnum)[keyof typeof DownloadStatusEnum];

export interface IDownloadResult {
  status: DownloadStatus;
  fullSavePath?: string;
  errorTitle?: string;
  errorMessage?: string;
}

export interface IDownloadCancelRequest {
  videoId: string;
  itag: number;
  // Fallback only; the main process tracks the full path of running and paused downloads
  savePath?: string;
}
