import type { IErrorExplanation } from "@main/types";
import { atom } from "jotai";

export const videoInfoErrorAtom = atom<IErrorExplanation | null>(null);
