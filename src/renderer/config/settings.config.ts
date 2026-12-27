import type { MantineColorScheme } from "@mantine/core";

// App default theme (matches defaultColorScheme in main.tsx)
export const DEFAULT_THEME: MantineColorScheme = "dark";

export const QUALITY_OPTIONS = [
  { value: "best", label: "Best available" },
  { value: "2160", label: "Up to 2160p (4K)" },
  { value: "1440", label: "Up to 1440p" },
  { value: "1080", label: "Up to 1080p" },
  { value: "720", label: "Up to 720p" },
  { value: "480", label: "Up to 480p" },
  { value: "360", label: "Up to 360p" },
];

export const SEARCH_LIMIT_OPTIONS = ["5", "10", "20", "50"].map((value) => ({
  value,
  label: `${value} videos`,
}));

export const SEARCH_HISTORY_LIMIT_OPTIONS = ["5", "10", "20"].map((value) => ({
  value,
  label: `${value} searches`,
}));

export const DEFAULT_FILE_NAME_TEMPLATE = "{title}";

export const FILE_NAME_TEMPLATE_PLACEHOLDERS = [
  { placeholder: "{title}", description: "Video title" },
  { placeholder: "{id}", description: "Video ID" },
];
