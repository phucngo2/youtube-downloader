import { IDownloadRequest } from "@main/types";
import { atom } from "jotai";

export interface ILastDownload {
  request: IDownloadRequest;
  isAudio: boolean;
}

/** Last started download, so Resume and Retry can send it again */
export const lastDownloadAtom = atom<ILastDownload | null>(null);
