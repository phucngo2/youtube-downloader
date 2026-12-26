import { useDownloadProgress } from "@renderer/modules/download-modal/hooks/use-download-progress";
import { invokePauseDownloadEvent } from "@renderer/modules/download-modal/handlers";
import {
  isMockDownloadEnabled,
  pauseMockDownload,
  resumeMockDownload,
} from "@renderer/modules/download-modal/utils";
import {
  sendDownloadAudioEvent,
  sendDownloadVideoEvent,
} from "@renderer/modules/video-download/handlers";
import { lastDownloadAtom } from "@renderer/stores";
import { DownloadStatusEnum } from "@main/types";
import { useAtomValue } from "jotai";
import { useCallback } from "react";

/** Pause, resume and retry for the download currently shown in the modal */
export const useDownloadControls = (): {
  pause: () => void;
  resume: () => void;
} => {
  const lastDownload = useAtomValue(lastDownloadAtom);
  const { setDownloadProgress, downloadProgress } = useDownloadProgress();

  const pause = useCallback((): void => {
    if (isMockDownloadEnabled()) {
      pauseMockDownload();
      return;
    }
    if (!lastDownload) return;
    const { videoId, itag } = lastDownload.request;
    invokePauseDownloadEvent({ videoId, itag });
    setDownloadProgress({
      ...downloadProgress,
      status: DownloadStatusEnum.Paused,
    });
  }, [lastDownload, downloadProgress, setDownloadProgress]);

  // Resume and retry both start the same request again; the worker continues from the part files
  const resume = useCallback((): void => {
    if (isMockDownloadEnabled()) {
      resumeMockDownload();
      return;
    }
    if (!lastDownload) return;
    const { request, isAudio } = lastDownload;
    if (isAudio) {
      sendDownloadAudioEvent(request);
    } else {
      sendDownloadVideoEvent(request);
    }
    setDownloadProgress({
      ...downloadProgress,
      status: DownloadStatusEnum.Downloading,
      errorTitle: undefined,
      errorMessage: undefined,
    });
  }, [lastDownload, downloadProgress, setDownloadProgress]);

  return { pause, resume };
};
