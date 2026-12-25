import { Ytdl, YtdlOptions } from "@distube/ytdl-core";
import fs from "node:fs";
import { Agent, fetch as undiciFetch, ProxyAgent } from "undici";
import { INetworkSettings } from "../types";

// Lookup and download must share the same instance config, since media URLs are bound to the IP that looked them up
export function createYtdl(network?: INetworkSettings): Ytdl {
  const cookie = network?.cookieFilePath
    ? fs.readFileSync(network.cookieFilePath, "utf-8")
    : undefined;

  let dispatcher: ProxyAgent | Agent | undefined;
  if (network?.proxyUrl) {
    dispatcher = new ProxyAgent(network.proxyUrl);
  } else if (network?.localAddress) {
    dispatcher = new Agent({ localAddress: network.localAddress });
  }

  const fetchWithDispatcher = dispatcher
    ? (((url: string | URL, init?: RequestInit) =>
        undiciFetch(url, {
          ...init,
          dispatcher,
        } as Parameters<typeof undiciFetch>[1])) as unknown as typeof fetch)
    : undefined;

  const options: YtdlOptions = { cookie, fetch: fetchWithDispatcher };
  return new Ytdl(options);
}
