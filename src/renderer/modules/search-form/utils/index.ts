import { VIDEO_ID_PATTERN, YOUTUBE_URL_PATTERN } from "@renderer/config";

export const isYoutubeLink = (value: string): boolean => {
  const trimmed = value.trim();

  return YOUTUBE_URL_PATTERN.test(trimmed) || VIDEO_ID_PATTERN.test(trimmed);
};
