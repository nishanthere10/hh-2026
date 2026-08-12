"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { UploadZone } from "@/components/UploadZone";
import { Preview } from "@/components/Preview";
import { ActionButtons } from "@/components/ActionButtons";
import { Footer } from "@/components/Footer";
import { useImageUpload } from "@/hooks/useImageUpload";

export default function Home() {
  const { image, isLoading, error, handleImageUpload, clearImage } =
    useImageUpload();
  const [frameElement, setFrameElement] = useState<HTMLElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleFrameReady = (frameRef: React.RefObject<HTMLDivElement>) => {
    if (frameRef.current) {
      setFrameElement(frameRef.current);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary w-full">
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      {!image ? (
        <UploadZone onUpload={handleImageUpload} isLoading={isLoading} error={error} />
      ) : (
        <div className="space-y-0">
          <Preview
            image={image}
            onFrameReady={handleFrameReady}
            actionBar={
              <ActionButtons
                frameElement={frameElement}
                isExporting={isExporting}
                onExportStart={() => setIsExporting(true)}
                onExportEnd={() => setIsExporting(false)}
              />
            }
          />
          <div className="py-8 px-4 md:px-8 text-center">
            <div className="max-w-content mx-auto">
              <button
                onClick={clearImage}
                className="font-ui text-white text-sm uppercase hover:text-primary focus:text-primary transition-colors opacity-70 hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                ← Upload Different Image
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
