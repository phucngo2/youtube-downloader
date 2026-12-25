import { app, ipcMain } from "electron";
import { EVENT_GET_APP_VERSION } from "../config";

export function registerAppHandlers() {
  ipcMain.handle(EVENT_GET_APP_VERSION, (_event): string => {
    return app.getVersion();
  });
}
