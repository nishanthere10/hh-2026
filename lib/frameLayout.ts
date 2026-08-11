export const FRAME_WIDTH = 800;
export const FRAME_HEIGHT = 1000;

// Image window offsets inside the frame (matches FrameOverlay's layout)
export const IMAGE_BOX_TOP = 88;
export const IMAGE_BOX_BOTTOM = 112;
export const IMAGE_BOX_LEFT = 32;
export const IMAGE_BOX_RIGHT = 32;
export const IMAGE_BOX_BORDER = 2;

// Inner image area (inside the border box)
export const IMAGE_WIDTH =
  FRAME_WIDTH - IMAGE_BOX_LEFT - IMAGE_BOX_RIGHT - IMAGE_BOX_BORDER * 2;
export const IMAGE_HEIGHT =
  FRAME_HEIGHT - IMAGE_BOX_TOP - IMAGE_BOX_BOTTOM - IMAGE_BOX_BORDER * 2;

// Shared aspect between the cropper window and the frame image window
// so that what the user frames is exactly what appears in the export.
export const CROP_ASPECT = IMAGE_WIDTH / IMAGE_HEIGHT;

export interface Size {
  width: number;
  height: number;
}

/**
 * Size the media so it covers a box of boxW x boxH,
 * mirroring react-easy-crop's cover computation.
 */
export function getCoverSize(
  imageWidth: number,
  imageHeight: number,
  boxWidth: number,
  boxHeight: number
): Size {
  const scale = Math.max(boxWidth / imageWidth, boxHeight / imageHeight);
  return {
    width: imageWidth * scale,
    height: imageHeight * scale,
  };
}

/**
 * Map a crop offset measured in the cropper's crop-box pixels onto the
 * frame's image window pixels (both boxes share CROP_ASPECT, so the
 * scale factor is identical on both axes).
 */
export function scaleCropToFrame(
  crop: { x: number; y: number },
  cropBoxWidth: number
): { x: number; y: number } {
  const k = cropBoxWidth > 0 ? IMAGE_WIDTH / cropBoxWidth : 1;
  return { x: crop.x * k, y: crop.y * k };
}
