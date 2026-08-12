"use client";

import {
  UploadedImage,
  ImageTransform,
  FrameTheme,
  CustomText,
  TeamTag,
  QrCorner,
} from "@/types";
import { FrameOverlay } from "./FrameOverlay";
import { ImageCropper } from "./ImageCropper";
import { ThemeSelector } from "./ThemeSelector";
import { CustomTextForm } from "./CustomTextForm";
import { TeamTagsPanel } from "./TeamTagsPanel";
import { QrCodePanel } from "./QrCodePanel";
import { generateQrDataUrl } from "@/lib/qr";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface PreviewProps {
  image: UploadedImage;
  onFrameReady: (frameRef: React.RefObject<HTMLDivElement>) => void;
  actionBar?: React.ReactNode;
}

function ToggleRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-ui text-white text-xs uppercase">{label}</span>
      <button
        onClick={onToggle}
        aria-pressed={checked}
        className={`px-4 py-2 font-ui font-bold text-xs uppercase border-2 border-solid transition-all ${
          checked
            ? "bg-primary text-bg-primary border-primary"
            : "bg-black/20 text-primary border-primary/50 hover:border-primary"
        }`}
      >
        [ {checked ? "ON" : "OFF"} ]
      </button>
    </div>
  );
}

export function Preview({ image, onFrameReady, actionBar }: PreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [isEditingPosition, setIsEditingPosition] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<FrameTheme>("classic");
  const [showLogoBadge, setShowLogoBadge] = useState(true);
  const [showPalmTrees, setShowPalmTrees] = useState(true);

  // Team tags state
  const [showTeamTags, setShowTeamTags] = useState(false);
  const [teamTags, setTeamTags] = useState<TeamTag[]>([
    { id: "member-1", name: "" },
    { id: "member-2", name: "" },
    { id: "member-3", name: "" },
  ]);

  // QR state
  const [qrEnabled, setQrEnabled] = useState(true);
  const [qrCorner, setQrCorner] = useState<QrCorner>("bottom-right");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  // Image transform state
  const [transform, setTransform] = useState<ImageTransform>({
    rotation: 0,
    zoom: 1,
    x: 0,
    y: 0,
  });

  // Crop box size (CSS px) reported by the cropper, used to map crop
  // coordinates onto the frame's image window.
  const [cropBoxWidth, setCropBoxWidth] = useState<number | null>(null);

  // Custom text state
  const [customText, setCustomText] = useState<CustomText>({
    name: "",
    twitter: "",
    title: "HACKER HOUSE GOA 2026",
    techStack: [],
  });

  // Auto-notify parent when frame ref ready
  useEffect(() => {
    if (frameRef.current) {
      onFrameReady(frameRef as React.RefObject<HTMLDivElement>);
    }
  }, [isGenerated, onFrameReady]);

  // Generate the QR payload for the current site origin whenever enabled.
  useEffect(() => {
    let cancelled = false;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://hackerhousegoa.dev";
    generateQrDataUrl(origin).then((dataUrl) => {
      if (!cancelled) setQrDataUrl(dataUrl);
    });
    return () => {
      cancelled = true;
    };
  }, [qrEnabled]);

  const handleGenerate = () => {
    if (isGenerated) return;

    setGenerateError(null);
    setIsGenerated(true);

    if (frameRef.current) {
      onFrameReady(frameRef as React.RefObject<HTMLDivElement>);
    }
  };

  const handleRotate = () => {
    setTransform((prev) => ({
      ...prev,
      rotation: (prev.rotation + 90) % 360,
    }));
  };

  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTransform((prev) => ({
      ...prev,
      zoom: parseFloat(e.target.value),
    }));
  };

  const handleCenter = () => {
    setTransform((prev) => ({
      ...prev,
      x: 0,
      y: 0,
    }));
  };

  const handleResetAll = () => {
    setTransform({
      rotation: 0,
      zoom: 1,
      x: 0,
      y: 0,
    });
  };

  const handleCropChange = (crop: { x: number; y: number }) => {
    setTransform((prev) => ({
      ...prev,
      x: crop.x,
      y: crop.y,
    }));
  };

  const handleCropSizeChange = (cropSize: { width: number; height: number }) => {
    setCropBoxWidth(cropSize.width);
  };

  const handleTeamTagUpdate = useCallback((index: number, name: string) => {
    setTeamTags((prev) =>
      prev.map((tag, i) => (i === index ? { ...tag, name } : tag))
    );
  }, []);

  return (
    <section id="frame" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-[1380px] mx-auto">
        <h2 className="font-display text-section-title font-black text-white uppercase mb-16 tracking-tight">
          FRAME STUDIO
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-start">
          {/* Controls Column */}
          <div className="md:col-span-5 w-full order-2 md:order-1">
            <h3 className="font-ui text-white font-bold text-sm uppercase opacity-70 tracking-wider mb-6">
              Original
            </h3>

            {isEditingPosition ? (
              <div className="border-2 border-solid border-primary overflow-hidden" style={{ minHeight: "400px" }}>
                <ImageCropper
                  imageSrc={image.src}
                  onCropChange={handleCropChange}
                  onZoomChange={(zoom) =>
                    setTransform((prev) => ({ ...prev, zoom }))
                  }
                  onCropComplete={() => {}}
                  onCropSizeChange={handleCropSizeChange}
                  zoom={transform.zoom}
                  rotation={transform.rotation}
                />
              </div>
            ) : (
              <div className="border-2 border-solid border-primary overflow-hidden">
                <Image
                  src={image.src}
                  alt="Original uploaded image"
                  className="w-full h-auto object-cover"
                  width={image.width}
                  height={image.height}
                  priority
                  unoptimized
                />
              </div>
            )}

            <p className="font-ui text-xs text-secondary-white mt-4">
              {image.width} × {image.height}px • {image.orientation}
            </p>

            {/* Image Controls */}
            <div className="mt-6 space-y-4 p-4 border-2 border-dashed border-primary/30 bg-black/10">
              <p className="font-ui text-primary text-xs font-bold uppercase tracking-wider mb-3">
                Image Controls
              </p>

              {/* Theme Selector */}
              <ThemeSelector
                selectedTheme={selectedTheme}
                onThemeChange={setSelectedTheme}
              />

              {/* Logo Badge Toggle */}
              <ToggleRow
                label="HH Logo Badge"
                checked={showLogoBadge}
                onToggle={() => setShowLogoBadge((v) => !v)}
              />

              {/* Palm Trees Toggle */}
              <ToggleRow
                label="Palm Trees"
                checked={showPalmTrees}
                onToggle={() => setShowPalmTrees((v) => !v)}
              />

              {/* Position Toggle */}
              <div className="flex items-center justify-between">
                <span className="font-ui text-white text-xs uppercase">Position</span>
                <button
                  onClick={() => setIsEditingPosition(!isEditingPosition)}
                  className={`px-4 py-2 font-ui font-bold text-xs uppercase border-2 border-solid transition-all ${
                    isEditingPosition
                      ? "bg-accent text-bg-primary border-accent"
                      : "bg-primary text-bg-primary border-primary hover:bg-accent hover:border-accent"
                  }`}
                >
                  [ {isEditingPosition ? "DONE" : "ADJUST"} ]
                </button>
              </div>

              {/* Rotation */}
              <div className="flex items-center justify-between">
                <span className="font-ui text-white text-xs uppercase">Rotate</span>
                <button
                  onClick={handleRotate}
                  className="px-4 py-2 bg-primary text-bg-primary font-ui font-bold text-xs uppercase border-2 border-solid border-primary hover:bg-accent hover:border-accent transition-all"
                >
                  [ ↻ 90° ]
                </button>
              </div>

              {/* Zoom Slider */}
              {!isEditingPosition && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-ui text-white text-xs uppercase">Zoom</span>
                    <span className="font-ui text-primary text-xs font-bold">
                      {transform.zoom.toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={transform.zoom}
                    onChange={handleZoomChange}
                    className="w-full h-2 bg-primary/30 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary"
                  />
                  <div className="flex justify-between font-ui text-xs text-secondary-white opacity-70">
                    <span>0.5x</span>
                    <span>3x</span>
                  </div>
                </div>
              )}

              {/* Reset Controls */}
              <div className="flex gap-2 pt-3 border-t border-primary/20">
                <button
                  onClick={handleCenter}
                  className="flex-1 px-3 py-2 bg-black/20 text-primary font-ui font-bold text-xs uppercase border-2 border-primary/50 hover:bg-primary hover:text-bg-primary hover:border-primary transition-all"
                >
                  [ CENTER ]
                </button>
                <button
                  onClick={handleResetAll}
                  className="flex-1 px-3 py-2 bg-black/20 text-accent font-ui font-bold text-xs uppercase border-2 border-accent/50 hover:bg-accent hover:text-bg-primary hover:border-accent transition-all"
                >
                  [ RESET ALL ]
                </button>
              </div>

              {/* Current Transform Info */}
              <div className="pt-3 border-t border-primary/20">
                <p className="font-ui text-xs text-secondary-white opacity-70">
                  Rotation: {transform.rotation}° • Zoom: {transform.zoom.toFixed(1)}x
                  {isEditingPosition && " • Drag to reposition"}
                </p>
              </div>
            </div>

            {/* Custom Text Form */}
            <div className="mt-6">
              <CustomTextForm
                customText={customText}
                onUpdate={setCustomText}
              />
            </div>

            {/* Team Tags Panel */}
            <div className="mt-6">
              <TeamTagsPanel
                enabled={showTeamTags}
                tags={teamTags}
                onToggle={() => setShowTeamTags((v) => !v)}
                onUpdate={handleTeamTagUpdate}
              />
            </div>

            {/* QR Code Panel */}
            <div className="mt-6">
              <QrCodePanel
                enabled={qrEnabled}
                corner={qrCorner}
                content={
                  typeof window !== "undefined"
                    ? window.location.origin
                    : "https://hackerhousegoa.dev"
                }
                onToggle={() => setQrEnabled((v) => !v)}
                onCornerChange={setQrCorner}
              />
            </div>
          </div>

          {/* Frame Column */}
          <div className="md:col-span-7 w-full order-1 md:order-2 sticky top-24">
            <h3 className="font-ui text-white font-bold text-sm uppercase opacity-70 tracking-wider mb-6">
              {isGenerated ? "Generated Frame" : "Frame Preview"}
            </h3>
            <div className="border-2 border-dashed border-primary/50 p-4 bg-black/20 flex items-center justify-center min-h-96">
              {isGenerated ? (
                <FrameOverlay
                  image={image}
                  frameRef={frameRef as React.RefObject<HTMLDivElement>}
                  transform={transform}
                  cropBoxWidth={cropBoxWidth}
                  theme={selectedTheme}
                  customText={customText}
                  showLogoBadge={showLogoBadge}
                  showPalmTrees={showPalmTrees}
                  showTeamTags={showTeamTags}
                  teamTags={teamTags}
                  qrEnabled={qrEnabled}
                  qrCorner={qrCorner}
                  qrDataUrl={qrDataUrl}
                />
              ) : (
                <div className="w-full max-w-sm aspect-[4/5] border-2 border-dashed border-primary/30 flex items-center justify-center">
                  <p className="font-ui text-primary text-sm uppercase opacity-70 text-center px-4">
                    Click Generate to Create Frame
                  </p>
                </div>
              )}
            </div>
            {generateError && (
              <p className="mt-4 font-ui text-accent text-sm uppercase text-center">
                {generateError}
              </p>
            )}

            <div className="mt-8 text-center">
              <button
                onClick={handleGenerate}
                disabled={isGenerated}
                className="px-12 py-4 bg-primary text-bg-primary font-ui font-bold text-button uppercase border-2 border-solid border-primary hover:bg-accent hover:border-accent hover:text-bg-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                {isGenerated ? "FRAME GENERATED ✓" : "[ GENERATE ]"}
              </button>
            </div>

            {/* Share / Download actions live below the whole studio grid */}
          </div>
        </div>

        {/* Action buttons pinned at the very bottom of the section */}
        {actionBar}
      </div>
    </section>
  );
}