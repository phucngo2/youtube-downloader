import { app, ipcMain } from "electron";
import { EVENT_GET_APP_VERSION } from "../config";

export function registerAppHandlers(): void {
  ipcMain.handle(EVENT_GET_APP_VERSION, (): string => {
    return app.getVersion();
  });
}
