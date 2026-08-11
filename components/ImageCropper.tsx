"use client";

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { CropArea } from "@/types";
import { CROP_ASPECT } from "@/lib/frameLayout";

interface ImageCropperProps {
  imageSrc: string;
  onCropChange: (crop: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
  onCropComplete: (croppedArea: CropArea, croppedAreaPixels: CropArea) => void;
  onCropSizeChange: (cropSize: { width: number; height: number }) => void;
  zoom: number;
  rotation: number;
}

export function ImageCropper({
  imageSrc,
  onCropChange,
  onZoomChange,
  onCropComplete,
  onCropSizeChange,
  zoom,
  rotation,
}: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });

  const handleCropChange = useCallback(
    (location: { x: number; y: number }) => {
      setCrop(location);
      onCropChange(location);
    },
    [onCropChange]
  );

  const handleCropComplete = useCallback(
    (croppedArea: CropArea, croppedAreaPixels: CropArea) => {
      onCropComplete(croppedArea, croppedAreaPixels);
    },
    [onCropComplete]
  );

  const handleCropSizeChange = useCallback(
    (cropSize: { width: number; height: number }) => {
      onCropSizeChange(cropSize);
    },
    [onCropSizeChange]
  );

  return (
    <div className="relative w-full h-full min-h-96">
      <Cropper
        image={imageSrc}
        crop={crop}
        zoom={zoom}
        rotation={rotation}
        aspect={CROP_ASPECT} // Matches the frame's image window aspect
        onCropChange={handleCropChange}
        onZoomChange={onZoomChange}
        onCropComplete={handleCropComplete}
        onCropSizeChange={handleCropSizeChange}
        style={{
          containerStyle: {
            backgroundColor: "#0E452C",
            border: "2px solid #FF2A85",
          },
          cropAreaStyle: {
            border: "2px dashed #FCEB2D",
          },
        }}
      />
    </div>
  );
}
