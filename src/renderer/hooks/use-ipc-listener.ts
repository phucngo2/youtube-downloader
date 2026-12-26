import { IpcRendererListener } from "@electron-toolkit/preload";
import { useEffect, useRef } from "react";

export const useIpcListener = (
  channel: string,
  listener: IpcRendererListener,
): void => {
  const savedHandler = useRef<IpcRendererListener | undefined>(undefined);
  useEffect(() => {
    savedHandler.current = listener;
  }, [listener]);
  useEffect(() => {
    if (!window.electron.ipcRenderer)
      throw new Error(
        "electron-use-ipc-listener: Use useIpcListener in the Renderer process only",
      );
    const eventHandler = (
      event: Parameters<IpcRendererListener>[0],
      ...rest: unknown[]
    ): void => savedHandler.current?.(event, ...rest);
    window.electron.ipcRenderer.on(channel, eventHandler);
    return () => {
      window.electron.ipcRenderer.removeAllListeners(channel);
    };
  }, [channel]);
};
