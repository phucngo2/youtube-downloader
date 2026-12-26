import {
  FALLBACK_TOTAL_BYTES,
  STORAGE_KEY_MOCK_DOWNLOAD,
  TICK_MS,
} from "@renderer/config";
import { DownloadStatusEnum } from "@main/types";
import { IDownloadProgressAtom } from "@renderer/stores";

/** Dev-only. Toggled from the Settings dialog; off by default. */
export const isMockDownloadEnabled = (): boolean =>
  import.meta.env.DEV &&
  localStorage.getItem(STORAGE_KEY_MOCK_DOWNLOAD) === "true";

export const setMockDownloadEnabled = (enabled: boolean): void => {
  localStorage.setItem(STORAGE_KEY_MOCK_DOWNLOAD, String(enabled));
};

interface IMockDownloadRequest {
  videoTitle: string;
  container: string;
  savePath: string | null;
  totalBytes?: number;
}

let timerId: number | undefined;
// Mock state kept across pause/resume
let mockRequest: IMockDownloadRequest | undefined;
let mockSetProgress: ((value: IDownloadProgressAtom) => void) | undefined;
let mockDownloaded = 0;

export const isMockDownloadRunning = (): boolean => timerId !== undefined;

export const cancelMockDownload = (): void => {
  window.clearInterval(timerId);
  timerId = undefined;
  mockRequest = undefined;
  mockSetProgress = undefined;
  mockDownloaded = 0;
};

const startMockTimer = (): void => {
  if (!mockRequest || !mockSetProgress) return;
  const setProgress = mockSetProgress;
  const request = mockRequest;
  const total = request.totalBytes || FALLBACK_TOTAL_BYTES;
  const step = total / 50;

  window.clearInterval(timerId);
  timerId = window.setInterval(() => {
    mockDownloaded = Math.min(total, mockDownloaded + step);

    if (mockDownloaded >= total) {
      cancelMockDownload();
      setProgress({
        downloaded: total,
        total,
        status: DownloadStatusEnum.Success,
        fullSavePath: [
          request.savePath,
          `${request.videoTitle}.${request.container}`,
        ]
          .filter(Boolean)
          .join("/"),
      });
      return;
    }

    setProgress({
      downloaded: mockDownloaded,
      total,
      status: DownloadStatusEnum.Downloading,
    });
  }, TICK_MS);
};

/**
 * Simulates download progress in the renderer so the download modal can be
 * tested in dev mode without running the backend download.
 */
export const simulateDownload = (
  request: IMockDownloadRequest,
  setProgress: (value: IDownloadProgressAtom) => void,
): void => {
  cancelMockDownload();
  mockRequest = request;
  mockSetProgress = setProgress;

  const total = request.totalBytes || FALLBACK_TOTAL_BYTES;
  setProgress({
    downloaded: 0,
    total,
    status: DownloadStatusEnum.Downloading,
  });
  startMockTimer();
};

export const pauseMockDownload = (): void => {
  if (!mockRequest || !mockSetProgress) return;
  window.clearInterval(timerId);
  timerId = undefined;
  mockSetProgress({
    downloaded: mockDownloaded,
    total: mockRequest.totalBytes || FALLBACK_TOTAL_BYTES,
    status: DownloadStatusEnum.Paused,
  });
};

/** Resumes a paused mock download from where it stopped */
export const resumeMockDownload = (): void => {
  if (!mockRequest || !mockSetProgress) return;
  mockSetProgress({
    downloaded: mockDownloaded,
    total: mockRequest.totalBytes || FALLBACK_TOTAL_BYTES,
    status: DownloadStatusEnum.Downloading,
  });
  startMockTimer();
};
