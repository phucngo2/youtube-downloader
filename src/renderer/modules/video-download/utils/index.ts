import { IVideoFormat } from "@main/types";
import type { IAppPreferences } from "@renderer/modules/settings/types";
import { BYTES_PER_MB } from "@renderer/config";

export interface IPresetAnalysis {
  // itag of the recommended video row, if any video exists
  presetItag?: number;
  // itags of video rows whose size exceeds the cap
  overCapItags: Set<number>;
}

const getSizeBytes = (format: IVideoFormat): number | undefined => {
  const size = Number(format.contentLength);
  return Number.isNaN(size) ? undefined : size;
};

// Picks the highest video within the quality limit that also fits the size cap.
// Falls back to the closest quality above the limit, or the smallest video if nothing fits the cap.
export const analyzePresets = (
  formats: IVideoFormat[],
  prefs: IAppPreferences,
): IPresetAnalysis => {
  const videos = formats
    .filter((f) => f.hasVideo && f.height)
    .sort((a, b) => (b.height ?? 0) - (a.height ?? 0));
  const overCapItags = new Set<number>();
  if (videos.length === 0) {
    return { overCapItags };
  }

  const maxHeight =
    prefs.defaultQuality === "best" ? Infinity : Number(prefs.defaultQuality);
  const underLimit = videos.filter((f) => (f.height ?? 0) <= maxHeight);
  // Nothing at or below the limit: take the lowest quality available
  const candidates = underLimit.length > 0 ? underLimit : [...videos].reverse();

  const capBytes =
    prefs.sizeCapMb > 0 ? prefs.sizeCapMb * BYTES_PER_MB : Infinity;
  const fitting = candidates.find((f) => {
    const size = getSizeBytes(f);
    return size === undefined || size <= capBytes;
  });
  const preset =
    fitting ??
    // Nothing fits the cap: take the smallest and flag it
    candidates.reduce((smallest, f) =>
      (getSizeBytes(f) ?? Infinity) < (getSizeBytes(smallest) ?? Infinity)
        ? f
        : smallest,
    );

  for (const video of videos) {
    const size = getSizeBytes(video);
    if (size !== undefined && size > capBytes) {
      overCapItags.add(video.itag);
    }
  }

  return { presetItag: preset.itag, overCapItags };
};

export const filterFormatList = (
  formatList: IVideoFormat[],
): IVideoFormat[] => {
  return removeDuplicatedItags(formatList).filter(
    (item) => !!item.contentLength && item.audioBitrate !== undefined,
  );
};

function removeDuplicatedItags(formats: IVideoFormat[]): IVideoFormat[] {
  const uniqueFormats = new Map<number, IVideoFormat>();

  for (const format of formats) {
    if (!uniqueFormats.has(format.itag)) {
      uniqueFormats.set(format.itag, format);
      continue;
    }
    if (format.url.includes("c=IOS")) {
      uniqueFormats.set(format.itag, format);
    }
  }

  return Array.from(uniqueFormats.values());
}
