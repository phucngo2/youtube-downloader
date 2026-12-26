import { IYoutubeSearchItem } from "@main/types";
import { atom } from "jotai";

// Keyword search results; null when the video info view is shown instead
export const searchResultsAtom = atom<IYoutubeSearchItem[] | null>(null);
