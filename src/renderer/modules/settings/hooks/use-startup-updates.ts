import {
  invokeCheckAppUpdateEvent,
  invokeUpdateYtdlEvent,
} from "@renderer/modules/settings/handlers";
import { appPreferencesAtom, appUpdateAtom } from "@renderer/stores";
import { useAtomValue, useSetAtom } from "jotai";
import { useEffect } from "react";

// Runs the enabled background update checks once when the app starts.
// Later preference changes do not trigger another run.
export const useStartupUpdates = (): void => {
  const prefs = useAtomValue(appPreferencesAtom);
  const setAppUpdate = useSetAtom(appUpdateAtom);

  useEffect(() => {
    if (prefs.ytdlAutoUpdate) {
      invokeUpdateYtdlEvent().catch((e) =>
        console.error("Failed to update ytdl:", e),
      );
    }
    if (prefs.appUpdateCheck) {
      invokeCheckAppUpdateEvent(prefs.appAutoUpdate)
        .then(setAppUpdate)
        .catch((e) => console.error("Failed to check app update:", e));
    }
  }, []);
};
