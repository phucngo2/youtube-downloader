import type { IAppPreferences } from "@renderer/modules/settings/types";
import { AppStorage } from "@renderer/utils";
import { atom } from "jotai";

// Writes through to storage so every update is persisted
export const appPreferencesAtom = atom<
  IAppPreferences,
  [IAppPreferences],
  void
>(AppStorage.getAppPreferences(), (_get, set, next) => {
  AppStorage.setAppPreferences(next);
  set(appPreferencesAtom, next);
});
