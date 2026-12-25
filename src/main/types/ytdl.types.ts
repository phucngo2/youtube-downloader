import { Thumbnail } from "@distube/ytdl-core";

export interface IVideoFormat {
  itag: number;
  url: string;
  mimeType?: string;
  bitrate?: number;
  audioBitrate?: number;
  width?: number;
  height?: number;
  quality?: string;
  container: string;
  hasVideo: boolean;
  hasAudio: boolean;
  contentLength?: string;
  qualityLabel?: string;
  fps?: number;
  audioQuality?: string;
}

export interface IVideoInfo {
  formats: IVideoFormat[];
  videoUrl: string;
  thumbnails: readonly Thumbnail[];
  title: string;
  keywords?: readonly string[];
  embedUrl: string;
  videoId: string;
}
