// Only the active network option is sent; the renderer enforces that proxy and agent are mutually exclusive
export interface INetworkSettings {
  proxyUrl?: string;
  localAddress?: string;
  cookieFilePath?: string;
}
