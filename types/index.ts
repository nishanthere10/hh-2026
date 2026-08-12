export interface UploadedImage {
  file: File;
  src: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: "portrait" | "landscape" | "square";
}

export interface ImageTransform {
  rotation: number; // 0, 90, 180, 270
  zoom: number; // 0.5 to 3
  x: number; // horizontal position
  y: number; // vertical position
}

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface UploadState {
  image: UploadedImage | null;
  isLoading: boolean;
  error: string | null;
}

export type SupportedFormat = "jpeg" | "png" | "heic";

export interface ValidationResult {
  valid: boolean;
  error?: string;
  format?: SupportedFormat;
}

export type FrameTheme = "classic" | "terminal" | "sunset" | "pixel" | "poster";

export interface ThemeConfig {
  id: FrameTheme;
  name: string;
  bgColor: string;
  borderColor: string;
  accentColor: string;
  textColor: string;
  secondaryBgColor: string;
  font: "display" | "ui" | "accent";
}

export interface CustomText {
  name: string;
  twitter: string;
  title: string;
  techStack: string[];
}

export interface TeamTag {
  id: string;
  name: string;
}

export type QrCorner = "bottom-right" | "bottom-left" | "top-right" | "top-left";
