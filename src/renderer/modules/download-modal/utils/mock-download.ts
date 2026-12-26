import { STORAGE_KEY_MOCK_DOWNLOAD } from "@renderer/config";
import { DownloadStatusEnum } from "@main/types";
import { IDownloadProgressAtom } from "@renderer/stores";

/** Dev-only. Toggled from the Settings dialog; off by default. */
export const isMockDownloadEnabled = (): boolean =>
  import.meta.env.DEV &&
  localStorage.getItem(STORAGE_KEY_MOCK_DOWNLOAD) === "true";

export const setMockDownloadEnabled = (enabled: boolean): void => {
  localStorage.setItem(STORAGE_KEY_MOCK_DOWNLOAD, String(enabled));
};

const FALLBACK_TOTAL_BYTES = 20 * 1024 * 1024;
const TICK_MS = 150;

interface IMockDownloadRequest {
  videoTitle: string;
  container: string;
  savePath: string | null;
  totalBytes?: number;
}

let timerId: number | undefined;

export const isMockDownloadRunning = (): boolean => timerId !== undefined;

export const cancelMockDownload = (): void => {
  window.clearInterval(timerId);
  timerId = undefined;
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

  const total = request.totalBytes || FALLBACK_TOTAL_BYTES;
  const step = total / 50;
  let downloaded = 0;

  setProgress({ downloaded, total, status: DownloadStatusEnum.Downloading });

  timerId = window.setInterval(() => {
    downloaded = Math.min(total, downloaded + step);

    if (downloaded >= total) {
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

    setProgress({ downloaded, total, status: DownloadStatusEnum.Downloading });
  }, TICK_MS);
};
