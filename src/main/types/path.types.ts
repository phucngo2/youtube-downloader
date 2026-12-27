export interface IOpenDirDialogResult {
  canceled: boolean;
  filePath?: string;
}

export interface ISavePathRequest {
  savePath: string;
  videoTitle: string;
  videoId: string;
  fileNameTemplate?: string;
}

export type FileExtensions = ".mp3" | ".mp4";
