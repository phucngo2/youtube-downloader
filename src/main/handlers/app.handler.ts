import { app, ipcMain, shell } from "electron";
import { EVENT_CHECK_APP_UPDATE, EVENT_GET_APP_VERSION } from "../config";
import { IAppUpdateInfo } from "../types";
import { checkAppUpdate } from "../utils";

// Each release is opened at most once per session, so the release page is not reopened on every check
const openedVersions = new Set<string>();

export function registerAppHandlers(): void {
  ipcMain.handle(EVENT_GET_APP_VERSION, (): string => {
    return app.getVersion();
  });

  ipcMain.handle(
    EVENT_CHECK_APP_UPDATE,
    async (_, autoUpdate: boolean): Promise<IAppUpdateInfo | null> => {
      const info = await checkAppUpdate();
      if (
        info?.updateAvailable &&
        autoUpdate &&
        !openedVersions.has(info.latestVersion)
      ) {
        openedVersions.add(info.latestVersion);
        await shell.openExternal(info.releaseUrl);
      }
      return info;
    },
  );
}
