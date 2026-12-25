import { IVideoInfo } from "../types";
import { VideoInfo } from "@distube/ytdl-core";

export const mapToIVideoInfo = (videoInfo: VideoInfo): IVideoInfo => {
  return {
    formats: videoInfo.formats.map((format) => ({
      container: format.container,
      contentLength: format.contentLength?.toString(),
      hasAudio: format.hasAudio,
      hasVideo: format.hasVideo,
      itag: format.itag,
      quality: format.quality,
      qualityLabel: format.qualityLabel,
      // SABR-only formats have no URL; an empty string keeps them unlinked
      url: format.url ?? "",
      audioBitrate: format.audioBitrate,
      audioQuality: format.audioQuality,
      bitrate: format.bitrate,
      fps: format.fps,
      height: format.height,
      mimeType: format.mimeType,
      width: format.width,
    })),
    title: videoInfo.videoDetails.title,
    thumbnails: videoInfo.videoDetails.thumbnails,
    keywords: videoInfo.videoDetails.keywords,
    embedUrl: `https://www.youtube.com/embed/${videoInfo.videoDetails.id}`,
    videoUrl: videoInfo.videoDetails.url,
    videoId: videoInfo.videoDetails.id,
  };
};
