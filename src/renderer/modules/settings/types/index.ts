// Proxy and agent are mutually exclusive, so a single mode drives both switches
export type NetworkMode = "none" | "proxy" | "agent";

export interface INetworkConfig {
  mode: NetworkMode;
  proxyUrl: string;
  localAddress: string;
  cookieFilePath: string;
}
