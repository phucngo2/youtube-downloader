import {
  DEFAULT_FILE_NAME_TEMPLATE,
  STORAGE_KEY_APP_PREFERENCES,
  STORAGE_KEY_NETWORK_CONFIG,
  STORAGE_KEY_SAVE_PATH,
  STORAGE_KEY_SEARCH_HISTORY,
} from "@renderer/config";
import type {
  IAppPreferences,
  INetworkConfig,
} from "@renderer/modules/settings/types";

export const DEFAULT_NETWORK_CONFIG: INetworkConfig = {
  mode: "none",
  proxyUrl: "",
  localAddress: "",
  cookieFilePath: "",
};

export const DEFAULT_APP_PREFERENCES: IAppPreferences = {
  defaultQuality: "best",
  sizeCapMb: 0,
  ytdlAutoUpdate: false,
  appUpdateCheck: false,
  appAutoUpdate: false,
  searchEnabled: false,
  searchResultLimit: 20,
  searchHistoryEnabled: false,
  searchHistoryLimit: 10,
  fileNameTemplate: DEFAULT_FILE_NAME_TEMPLATE,
};

export const AppStorage = {
  setAppPreferences(prefs: IAppPreferences) {
    localStorage.setItem(STORAGE_KEY_APP_PREFERENCES, JSON.stringify(prefs));
  },
  getAppPreferences(): IAppPreferences {
    const raw = localStorage.getItem(STORAGE_KEY_APP_PREFERENCES);
    if (!raw) {
      return { ...DEFAULT_APP_PREFERENCES };
    }
    try {
      return { ...DEFAULT_APP_PREFERENCES, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_APP_PREFERENCES };
    }
  },
  setSearchHistory(history: string[]) {
    localStorage.setItem(STORAGE_KEY_SEARCH_HISTORY, JSON.stringify(history));
  },
  getSearchHistory(): string[] {
    try {
      const parsed = JSON.parse(
        localStorage.getItem(STORAGE_KEY_SEARCH_HISTORY) ?? "[]",
      );
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },
  setSavePath(savePath: string) {
    localStorage.setItem(STORAGE_KEY_SAVE_PATH, savePath);
  },
  getSavePath() {
    return localStorage.getItem(STORAGE_KEY_SAVE_PATH);
  },
  setNetworkConfig(config: INetworkConfig) {
    localStorage.setItem(STORAGE_KEY_NETWORK_CONFIG, JSON.stringify(config));
  },
  getNetworkConfig(): INetworkConfig {
    const raw = localStorage.getItem(STORAGE_KEY_NETWORK_CONFIG);
    if (!raw) {
      return { ...DEFAULT_NETWORK_CONFIG };
    }
    try {
      return { ...DEFAULT_NETWORK_CONFIG, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_NETWORK_CONFIG };
    }
  },
};
