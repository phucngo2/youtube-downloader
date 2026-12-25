import type { INetworkSettings } from "@main/types";
import type { INetworkConfig } from "@renderer/modules/settings/types";
import { AppStorage } from "@renderer/utils";

// Only the active network option is sent to the main process
export const toNetworkSettings = (config: INetworkConfig): INetworkSettings => {
  const network: INetworkSettings = {};
  if (config.mode === "proxy" && config.proxyUrl.trim()) {
    network.proxyUrl = config.proxyUrl.trim();
  }
  if (config.mode === "agent" && config.localAddress.trim()) {
    network.localAddress = config.localAddress.trim();
  }
  if (config.cookieFilePath) {
    network.cookieFilePath = config.cookieFilePath;
  }
  return network;
};

export const getNetworkSettings = (): INetworkSettings =>
  toNetworkSettings(AppStorage.getNetworkConfig());
