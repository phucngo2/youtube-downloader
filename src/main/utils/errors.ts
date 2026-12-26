import { YtdlError, YtdlErrorCode } from "@distube/ytdl-core";
import type { IErrorExplanation } from "../types";

const EXPLANATIONS: Partial<
  Record<YtdlErrorCode, Omit<IErrorExplanation, "code">>
> = {
  AGE_RESTRICTED: {
    title: "Age-restricted video",
    message:
      "YouTube requires a signed-in, age-verified account for this video. Add a cookie file in Settings > Network and try again.",
  },
  REGION_BLOCKED: {
    title: "Not available in your region",
    message:
      "This video is blocked in your country. Use a proxy in Settings > Network that is located in an allowed region.",
  },
  NOT_FOUND: {
    title: "Video unavailable",
    message:
      "The video does not exist or was removed. Check that the link is correct.",
  },
  PRIVATE: {
    title: "Private video",
    message: "The owner made this video private, so it cannot be downloaded.",
  },
  MEMBERS_ONLY: {
    title: "Members-only video",
    message:
      "This video is only available to channel members. A cookie file from a member account is required.",
  },
  PREMIUM_ONLY: {
    title: "YouTube Premium video",
    message: "This video requires YouTube Premium or a rental.",
  },
  NOT_STARTED: {
    title: "Not started yet",
    message: "This premiere or live stream has not started yet.",
  },
  RATE_LIMITED: {
    title: "Rate limited",
    message:
      "YouTube is temporarily limiting requests from your network. Wait a few minutes before trying again, or use a different proxy.",
  },
  BOT_CHECK: {
    title: "Bot check required",
    message:
      "YouTube asked to confirm you are not a bot. Wait a while, or add a cookie file in Settings > Network.",
  },
  AUTH_FAILED: {
    title: "Cookie expired",
    message:
      "The cookie file is no longer signed in to YouTube. Export a new cookie file and update it in Settings > Network.",
  },
  NO_FORMAT: {
    title: "No downloadable format",
    message: "YouTube did not return a format that matches this request.",
  },
  REQUEST_FAILED: {
    title: "Network error",
    message:
      "The request to YouTube failed. Check your connection, proxy, or try again later.",
  },
};

const FALLBACK: Omit<IErrorExplanation, "code"> = {
  title: "Something went wrong",
  message: "An unexpected error occurred. Please try again.",
};

export function explainError(error: unknown): IErrorExplanation {
  if (YtdlError.is(error)) {
    const explanation = EXPLANATIONS[error.code];
    if (explanation) {
      return { code: error.code, ...explanation };
    }
    return { code: error.code, title: FALLBACK.title, message: error.message };
  }
  return {
    code: "UNKNOWN",
    title: FALLBACK.title,
    message: error instanceof Error ? error.message : FALLBACK.message,
  };
}
