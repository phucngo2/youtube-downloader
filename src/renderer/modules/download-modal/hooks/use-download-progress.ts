import {
  downloadProgressAtom,
  downloadProgressAtomInitialValue,
  IDownloadProgressAtom,
} from "@renderer/stores";
import { useAtom } from "jotai";
import { useCallback } from "react";

export const useDownloadProgress = (): {
  downloadProgress: IDownloadProgressAtom;
  setDownloadProgress: (value: IDownloadProgressAtom) => void;
  clearProgress: () => void;
} => {
  const [downloadProgress, setDownloadProgress] = useAtom(downloadProgressAtom);

  const clearProgress = useCallback((): void => {
    setDownloadProgress(downloadProgressAtomInitialValue);
  }, [setDownloadProgress]);

  return {
    downloadProgress,
    setDownloadProgress,
    clearProgress,
  };
};
