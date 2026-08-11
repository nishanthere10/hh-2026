"use client";

import { useRef, useState, useEffect } from "react";
import { UploadedImage, ImageTransform, FrameTheme, CustomText } from "@/types";
import { getTheme, FONT_FAMILIES } from "@/lib/themes";
import {
  FRAME_WIDTH,
  FRAME_HEIGHT,
  IMAGE_WIDTH,
  IMAGE_HEIGHT,
  getCoverSize,
  scaleCropToFrame,
} from "@/lib/frameLayout";

interface FrameOverlayProps {
  image: UploadedImage;
  frameRef: React.RefObject<HTMLDivElement>;
  transform?: ImageTransform;
  cropBoxWidth?: number | null;
  theme?: FrameTheme;
  customText?: CustomText;
  showLogoBadge?: boolean;
  showPalmTrees?: boolean;
}

export function FrameOverlay({
  image,
  frameRef,
  transform,
  cropBoxWidth,
  theme = "classic",
  customText,
  showLogoBadge = true,
  showPalmTrees = true,
}: FrameOverlayProps) {
  const rotation = transform?.rotation || 0;
  const zoom = transform?.zoom || 1;

  const themeConfig = getTheme(theme);

  // Scale the fixed-size frame down to fit its container (mobile).
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      setScale(width > 0 ? Math.min(1, width / FRAME_WIDTH) : 1);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Replicate the cropper's rendering inside the frame: the media covers the
  // image window, is centered, then translated/rotated/scaled the same way
  // react-easy-crop does, scaled from crop-box pixels to frame pixels.
  const cover = getCoverSize(image.width, image.height, IMAGE_WIDTH, IMAGE_HEIGHT);
  const pan = scaleCropToFrame(
    { x: transform?.x || 0, y: transform?.y || 0 },
    cropBoxWidth || IMAGE_WIDTH
  );

  // Display logic: Use custom text if provided, otherwise defaults
  const displayName = customText?.name || "";
  const displayTwitter = customText?.twitter || "";
  const displayTitle = customText?.title || "HACKER HOUSE GOA";
  const displayTechStack = customText?.techStack || [];
  const hasCustomText = displayName || displayTwitter || displayTechStack.length > 0;

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden"
      style={{ aspectRatio: `${FRAME_WIDTH} / ${FRAME_HEIGHT}` }}
    >
      <div
        ref={frameRef}
        id="frame-overlay"
        className="relative mx-auto overflow-hidden border-2"
        style={{
          width: `${FRAME_WIDTH}px`,
          height: `${FRAME_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          backgroundColor: themeConfig.bgColor,
          borderColor: themeConfig.borderColor,
        }}
      >
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: themeConfig.bgColor }}
        />

        {/* Top Border with HH Logo */}
        <div
          className="absolute top-0 left-0 right-0 h-12 flex items-center justify-center border-b-2"
          style={{
            backgroundColor: themeConfig.accentColor,
            borderColor: themeConfig.secondaryBgColor,
          }}
        >
          <span
            className="text-sm tracking-wider font-bold"
            style={{
              color: themeConfig.secondaryBgColor,
              fontFamily: FONT_FAMILIES[themeConfig.font],
            }}
          >
            HH
          </span>
        </div>

        {/* Image Container with Transform */}
        <div
          className="absolute overflow-hidden border-2"
          style={{
            top: "88px",
            bottom: "112px",
            left: "32px",
            right: "32px",
            backgroundColor: themeConfig.secondaryBgColor,
            borderColor: themeConfig.accentColor,
          }}
        >
          <div
            className="absolute overflow-hidden"
            style={{
              top: 0,
              left: 0,
              width: IMAGE_WIDTH,
              height: IMAGE_HEIGHT,
            }}
          >
            <div
              className="absolute"
              style={{
                width: cover.width,
                height: cover.height,
                left: "50%",
                top: "50%",
                marginLeft: -cover.width / 2,
                marginTop: -cover.height / 2,
                transform: `translate(${pan.x}px, ${pan.y}px) rotate(${rotation}deg) scale(${zoom})`,
                transformOrigin: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> required for html-to-image export reliability */}
              <img
                src={image.src}
                alt="Framed image"
                className="w-full h-full"
                draggable={false}
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Circular Badge Overlay - bottom-left corner of the image */}
        {showLogoBadge && (
          <div
            className="absolute w-40 h-40 rounded-full overflow-hidden border-4 shadow-2xl z-20"
            style={{
              left: "32px",
              bottom: "112px",
              borderColor: themeConfig.accentColor,
              backgroundColor: themeConfig.secondaryBgColor,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> required for html-to-image export reliability */}
            <img
              src="/hacker-house-logo.webp"
              alt="HH Badge"
              className="absolute inset-0 w-full h-full object-contain p-6"
              style={{ objectPosition: "center" }}
              draggable={false}
              loading="eager"
            />
          </div>
        )}

        {/* Hackathon Details - Bottom Right Corner */}
        <div
          className="absolute bottom-24 right-6 w-[180px] p-3 border-2 shadow-xl z-10"
          style={{
            backgroundColor: themeConfig.secondaryBgColor,
            borderColor: themeConfig.accentColor,
          }}
        >
          {/* Header */}
          <div
            className="pb-2 mb-2 border-b-2"
            style={{ borderColor: themeConfig.accentColor }}
          >
            <p
              className="text-[11px] font-black uppercase tracking-widest text-center"
              style={{
                color: themeConfig.textColor,
                fontFamily: FONT_FAMILIES.display,
              }}
            >
              HACKATHON
            </p>
          </div>

          {/* Details */}
          <div className="space-y-1.5">
            {/* Location */}
            <div className="flex items-start gap-2">
              <div
                className="w-4 h-4 border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  borderColor: themeConfig.accentColor,
                  backgroundColor: themeConfig.accentColor,
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: themeConfig.secondaryBgColor }}
                ></div>
              </div>
              <p
                className="text-[9px] font-bold uppercase leading-tight"
                style={{ color: themeConfig.textColor, fontFamily: FONT_FAMILIES.ui }}
              >
                GOA, INDIA
              </p>
            </div>

            {/* Date */}
            <div className="flex items-start gap-2">
              <div
                className="w-4 h-4 border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  borderColor: themeConfig.accentColor,
                  backgroundColor: "transparent",
                }}
              >
                <div
                  className="w-2 h-0.5"
                  style={{ backgroundColor: themeConfig.accentColor }}
                ></div>
              </div>
              <p
                className="text-[9px] font-bold uppercase leading-tight"
                style={{ color: themeConfig.textColor, fontFamily: FONT_FAMILIES.ui }}
              >
                OCTOBER 2026
              </p>
            </div>
          </div>

          {/* Footer Tagline */}
          <div
            className="mt-2 pt-2 border-t-2"
            style={{ borderColor: themeConfig.accentColor }}
          >
            <p
              className="text-[8px] font-black uppercase text-center tracking-wider"
              style={{ color: themeConfig.accentColor, fontFamily: FONT_FAMILIES.accent }}
            >
              BUILD • SHIP • WIN
            </p>
          </div>
        </div>

        {/* Bottom Section with Palm Tree Background */}
        <div
          className="absolute bottom-0 left-0 right-0 p-8 border-t-2 space-y-2 relative overflow-hidden"
          style={{
            backgroundColor: themeConfig.secondaryBgColor,
            borderColor: themeConfig.accentColor,
          }}
        >
          {/* Palm Tree Background - at the BOTTOM of frame, taller than the strip */}
          {showPalmTrees && (
            <div className="absolute -inset-x-6 -inset-y-12 opacity-20">
              {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> required for html-to-image export reliability */}
              <img
                src="/footer-trees.png?v=2"
                alt="Palm trees background"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "bottom" }}
                draggable={false}
                loading="eager"
              />
            </div>
          )}

          {/* Text content overlaid on top */}
          <div className="relative z-10">
            {/* Title/Name */}
            <p
              className="text-lg md:text-xl font-black uppercase tracking-tight"
              style={{
                color: themeConfig.textColor,
                fontFamily: FONT_FAMILIES[themeConfig.font],
              }}
            >
              {displayTitle}
            </p>

            {/* Name & Twitter if provided */}
            {hasCustomText && (
              <div className="space-y-1">
                {displayName && (
                  <p
                    className="text-base font-bold"
                    style={{ color: themeConfig.textColor, fontFamily: FONT_FAMILIES.ui }}
                  >
                    {displayName}
                  </p>
                )}
                {displayTwitter && (
                  <p
                    className="text-sm font-bold opacity-80"
                    style={{ color: themeConfig.accentColor, fontFamily: FONT_FAMILIES.ui }}
                  >
                    @{displayTwitter}
                  </p>
                )}
              </div>
            )}

            {/* Tech Stack Pills */}
            {displayTechStack.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {displayTechStack.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs font-bold border"
                    style={{
                      backgroundColor: themeConfig.accentColor,
                      color: themeConfig.secondaryBgColor,
                      borderColor: themeConfig.accentColor,
                      fontFamily: FONT_FAMILIES.ui,
                    }}
                  >
                    {tech}
                  </span>
                ))}
                {displayTechStack.length > 3 && (
                  <span
                    className="px-2 py-1 text-xs font-bold opacity-70"
                    style={{ color: themeConfig.textColor, fontFamily: FONT_FAMILIES.ui }}
                  >
                    +{displayTechStack.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Default bottom row (2026 + hashtag) */}
            <div className="flex items-center justify-between pt-1">
              <p
                className="text-sm font-bold"
                style={{ color: themeConfig.accentColor, fontFamily: FONT_FAMILIES.ui }}
              >
                2026
              </p>
              <p
                className="text-xs font-bold tracking-wider"
                style={{ color: themeConfig.accentColor, fontFamily: FONT_FAMILIES.ui }}
              >
                #FrameInGoa
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Corner Elements */}
        <div
          className="absolute top-16 right-6 w-8 h-8 border-2 border-dashed opacity-50"
          style={{ borderColor: themeConfig.accentColor }}
        />
        <div
          className="absolute bottom-20 left-6 w-6 h-6 border-2 border-dashed opacity-30"
          style={{ borderColor: themeConfig.borderColor }}
        />
      </div>
    </div>
  );
}
