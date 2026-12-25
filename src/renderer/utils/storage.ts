import {
  STORAGE_KEY_NETWORK_CONFIG,
  STORAGE_KEY_SAVE_PATH,
} from "@renderer/config";
import type { INetworkConfig } from "@renderer/modules/settings/types";

export const DEFAULT_NETWORK_CONFIG: INetworkConfig = {
  mode: "none",
  proxyUrl: "",
  localAddress: "",
  cookieFilePath: "",
};

export const AppStorage = {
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
