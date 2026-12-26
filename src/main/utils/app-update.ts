import { app } from "electron";
import type { IAppUpdateInfo } from "../types";
import { compareVersions } from "./ytdl-runtime";

interface IGithubRelease {
  tag_name: string;
  html_url: string;
}

// Returns null when no update URL is configured or the check fails, so the UI stays silent
export async function checkAppUpdate(): Promise<IAppUpdateInfo | null> {
  const updateUrl = import.meta.env.MAIN_VITE_UPDATE_URL;
  if (!updateUrl) return null;

  try {
    const res = await fetch(updateUrl, {
      headers: { accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`Update server responded ${res.status}`);
    const release = (await res.json()) as IGithubRelease;
    const latestVersion = release.tag_name.replace(/^v/, "");
    const currentVersion = app.getVersion();
    return {
      currentVersion,
      latestVersion,
      releaseUrl: release.html_url,
      updateAvailable: compareVersions(latestVersion, currentVersion) > 0,
    };
  } catch (e) {
    console.error("Failed to check app update:", e);
    return null;
  }
}
