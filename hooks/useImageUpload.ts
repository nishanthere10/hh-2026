import { useState, useCallback, useEffect } from "react";
import { UploadedImage, UploadState, ValidationResult } from "@/types";
import { validateImageFile, getImageDimensions } from "@/lib/imageValidation";
import { convertHeicToPng } from "@/lib/imageConversion";

export function useImageUpload() {
  const [state, setState] = useState<UploadState>({
    image: null,
    isLoading: false,
    error: null,
  });

  // Revoke the object URL of the previous image when it is replaced or the
  // component unmounts. Runs as an effect cleanup so it is not double-fired
  // by React StrictMode the way setState updater side effects would be.
  useEffect(() => {
    return () => {
      if (state.image?.src) {
        URL.revokeObjectURL(state.image.src);
      }
    };
  }, [state.image?.src]);

  const handleImageUpload = useCallback(async (file: File): Promise<void> => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      image: null,
    }));

    const validation: ValidationResult = validateImageFile(file);
    if (!validation.valid) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: validation.error || "Invalid file",
      }));
      return;
    }

    let fileToProcess = file;
    if (validation.format === "heic") {
      try {
        fileToProcess = await convertHeicToPng(file);
      } catch {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: "Failed to convert HEIC image. Please try a JPG or PNG.",
        }));
        return;
      }
    }

    let src: string | null = null;
    try {
      src = URL.createObjectURL(fileToProcess);
      const { width, height } = await getImageDimensions(src);

      const aspectRatio = width / height;
      let orientation: "portrait" | "landscape" | "square";

      if (Math.abs(aspectRatio - 1) < 0.1) {
        orientation = "square";
      } else if (aspectRatio > 1) {
        orientation = "landscape";
      } else {
        orientation = "portrait";
      }

      const uploadedImage: UploadedImage = {
        file: fileToProcess,
        src,
        width,
        height,
        aspectRatio,
        orientation,
      };

      setState((prev) => ({
        ...prev,
        image: uploadedImage,
        isLoading: false,
        error: null,
      }));
    } catch (err) {
      if (src) {
        URL.revokeObjectURL(src);
      }
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to process image. Please try a different file.",
      }));
    }
  }, []);

  const clearImage = useCallback(() => {
    setState({
      image: null,
      isLoading: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    handleImageUpload,
    clearImage,
  };
}
