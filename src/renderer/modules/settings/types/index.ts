// "best" or the maximum video height as a string (e.g. "1080")
export type DefaultQuality = string;

export interface IAppPreferences {
  defaultQuality: DefaultQuality;
  // Size cap in MB for a single video; 0 disables the cap
  sizeCapMb: number;
  ytdlAutoUpdate: boolean;
  appUpdateCheck: boolean;
  appAutoUpdate: boolean;
  // Off: the search bar only accepts video ids or urls
  searchEnabled: boolean;
  // Max number of results shown for a keyword search
  searchResultLimit: number;
  // Off: keyword searches are not saved or suggested
  searchHistoryEnabled: boolean;
  // Max number of saved searches kept in history
  searchHistoryLimit: number;
  // Saved file name without extension; {title} and {id} are replaced
  fileNameTemplate: string;
}

// Proxy and agent are mutually exclusive, so a single mode drives both switches
export type NetworkMode = "none" | "proxy" | "agent";

export interface INetworkConfig {
  mode: NetworkMode;
  proxyUrl: string;
  localAddress: string;
  cookieFilePath: string;
}
