import { ValidationResult, SupportedFormat } from "@/types";

const SUPPORTED_FORMATS = ["image/jpeg", "image/png", "image/heic"];
const SUPPORTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".heic"];
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export function validateImageFile(file: File): ValidationResult {
  if (!file) {
    return { valid: false, error: "No file provided" };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: "File size exceeds 50MB limit" };
  }

  // Check MIME type first
  const isValidMime = SUPPORTED_FORMATS.includes(file.type);
  
  // Fallback: Check file extension for HEIC (browsers often report wrong MIME)
  let isValidExtension = false;
  const fileName = file.name.toLowerCase();
  if (fileName) {
    isValidExtension = SUPPORTED_EXTENSIONS.some(ext => fileName.endsWith(ext));
  }

  if (!isValidMime && !isValidExtension) {
    return {
      valid: false,
      error: "Unsupported format. Use JPG, PNG, or HEIC",
    };
  }

  let format: SupportedFormat;
  if (file.type === "image/jpeg" || fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
    format = "jpeg";
  } else if (file.type === "image/png" || fileName.endsWith(".png")) {
    format = "png";
  } else {
    format = "heic"; // HEIC by extension or MIME
  }

  return { valid: true, format };
}

export function getImageDimensions(
  src: string
): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      reject(new Error("Failed to load image"));
    };
    img.src = src;
  });
}
