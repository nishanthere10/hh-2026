"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { ErrorBanner } from "./StatusBanner";

interface UploadZoneProps {
  onUpload: (file: File) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function UploadZone({ onUpload, isLoading, error }: UploadZoneProps) {
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        await onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/heic": [".heic"],
    },
    maxFiles: 1,
    disabled: isLoading,
  });

  return (
    <section id="frame" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-content mx-auto">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed border-primary px-8 py-16 md:py-24 text-center cursor-pointer transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 ${
            isDragActive
              ? "border-primary bg-primary/10"
              : "hover:bg-primary/5 hover:border-accent"
          } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          <input {...getInputProps()} />

          {isLoading ? (
            <div className="space-y-6">
              <p className="font-ui text-primary text-lg md:text-xl font-bold uppercase">
                PROCESSING<span className="animate-terminal-blink">_</span>
              </p>
              {/* Terminal-style progress indicator */}
              <div className="max-w-md mx-auto">
                <div className="flex justify-center items-center gap-1">
                  <span className="font-ui text-primary text-xs">[</span>
                  <div className="flex gap-0.5">
                    <span className="w-2 h-2 bg-primary animate-pulse" style={{animationDelay: '0ms'}}></span>
                    <span className="w-2 h-2 bg-primary animate-pulse" style={{animationDelay: '150ms'}}></span>
                    <span className="w-2 h-2 bg-primary animate-pulse" style={{animationDelay: '300ms'}}></span>
                    <span className="w-2 h-2 bg-primary/30"></span>
                    <span className="w-2 h-2 bg-primary/30"></span>
                  </div>
                  <span className="font-ui text-primary text-xs">]</span>
                </div>
                <p className="font-ui text-xs text-secondary-white mt-4 opacity-70">
                  Converting HEIC images may take a few seconds...
                </p>
              </div>
            </div>
          ) : isDragActive ? (
            <div className="space-y-4">
              <p className="font-ui text-primary text-xl md:text-2xl font-bold uppercase">
                DROP YOUR IMAGE HERE
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              <p className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight">
                [ UPLOAD ]
              </p>
              <p className="font-ui text-white text-base md:text-lg">
                Drag and drop your photo here or click to browse
              </p>
              <div className="flex flex-wrap gap-6 justify-center font-ui text-sm text-secondary-white">
                <span>JPG</span>
                <span className="text-accent">•</span>
                <span>PNG</span>
                <span className="text-accent">•</span>
                <span>HEIC</span>
              </div>
              <p className="font-ui text-xs text-secondary-white opacity-70">
                Maximum file size: 50MB
              </p>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-8">
            <ErrorBanner>{error}</ErrorBanner>
          </div>
        )}
      </div>
    </section>
  );
}
