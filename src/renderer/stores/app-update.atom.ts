import type { IAppUpdateInfo } from "@main/types";
import { atom } from "jotai";

// Latest check result; null when no check has run or no update URL is configured
export const appUpdateAtom = atom<IAppUpdateInfo | null>(null);
