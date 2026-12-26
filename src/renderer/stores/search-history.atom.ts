import { AppStorage } from "@renderer/utils";
import { atom } from "jotai";
import { appPreferencesAtom } from "./app-preferences.atom";

// Writes through to storage so every update is persisted
export const searchHistoryAtom = atom<string[], [string[]], void>(
  AppStorage.getSearchHistory(),
  (_get, set, next) => {
    AppStorage.setSearchHistory(next);
    set(searchHistoryAtom, next);
  },
);

// Most recent first, without duplicates (case-insensitive), capped by the history limit
export const addSearchHistoryAtom = atom(null, (get, set, keyword: string) => {
  const trimmed = keyword.trim();
  if (!trimmed) return;

  const { searchHistoryLimit } = get(appPreferencesAtom);
  const rest = get(searchHistoryAtom).filter(
    (item) => item.toLowerCase() !== trimmed.toLowerCase(),
  );
  set(searchHistoryAtom, [trimmed, ...rest].slice(0, searchHistoryLimit));
});
