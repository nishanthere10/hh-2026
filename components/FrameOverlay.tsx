"use client";

import { useRef, useState, useEffect } from "react";
import {
  UploadedImage,
  ImageTransform,
  FrameTheme,
  CustomText,
  TeamTag,
  QrCorner,
} from "@/types";
import { getTheme, FONT_FAMILIES, getReadableTextColor } from "@/lib/themes";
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
  showTeamTags?: boolean;
  teamTags?: TeamTag[];
  qrEnabled?: boolean;
  qrCorner?: QrCorner;
  qrDataUrl?: string | null;
}

const QR_POSITION: Record<QrCorner, React.CSSProperties> = {
    "bottom-right": { right: "26px", bottom: "26px", width: "96px", height: "96px" },
    "bottom-left": { left: "26px", bottom: "26px", width: "96px", height: "96px" },
    "top-right": { right: "28px", top: "10px", width: "84px", height: "84px" },
    "top-left": { left: "28px", top: "10px", width: "84px", height: "84px" },
  };

export function FrameOverlay({
  image,
  frameRef,
  transform,
  cropBoxWidth,
  theme = "classic",
  customText,
  showLogoBadge = true,
  showPalmTrees = true,
  showTeamTags = false,
  teamTags = [],
  qrEnabled = true,
  qrCorner = "bottom-right",
  qrDataUrl,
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
  const displayName = customText?.name?.trim() || "";
  const rawTwitter = customText?.twitter?.trim() || "";
  const displayTwitter = rawTwitter
    ? rawTwitter.startsWith("@")
      ? rawTwitter
      : `@${rawTwitter}`
    : "";
  const rawTitle = customText?.title?.trim() || "";
  const displayTitle = rawTitle;
  const showBuilderTitle = Boolean(
    rawTitle && rawTitle.toUpperCase() !== "HACKER HOUSE GOA 2026"
  );
  const displayTechStack = customText?.techStack || [];
  const filledTags = showTeamTags
    ? teamTags.filter((tag) => tag.name.trim().length > 0)
    : [];
  const hasNameOrHandle = Boolean(displayName || displayTwitter);
  const readable = getReadableTextColor(themeConfig);

  // Left-column offset for all bottom-strip content. Shifts right when the
  // QR sits at the bottom-left so nothing ever renders on top of it.
  const stripX = qrCorner === "bottom-left" && qrEnabled ? "144px" : "36px";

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

        {/* Slim Top Strip with Brand */}
        <div
          className="absolute top-0 left-0 right-0 h-[38px] flex items-center justify-center border-b-2 z-10"
          style={{
            backgroundColor: themeConfig.accentColor,
            borderColor: themeConfig.secondaryBgColor,
          }}
        >
          <span
            className="text-[13px] tracking-[0.25em] font-bold uppercase"
            style={{
              color: themeConfig.secondaryBgColor,
              fontFamily: FONT_FAMILIES[themeConfig.font],
            }}
          >
            ◆ Hacker House Goa 2026 ◆
          </span>
        </div>

        {/* Image Container with Transform */}
        <div
          className="absolute overflow-hidden border-2"
          style={{
            top: "48px",
            bottom: "180px",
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

        {/* Square Logo Sticker - circular, straddling the top strip */}
        {showLogoBadge && (
          <div
            className="absolute w-32 h-32 overflow-hidden border-4 shadow-2xl z-20"
            style={{
              left: "20px",
              top: "32px",
              borderRadius: "9999px",
              borderColor: themeConfig.accentColor,
              backgroundColor: themeConfig.secondaryBgColor,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> required for html-to-image export reliability */}
            <img
              src="/hacker-house-logo.webp"
              alt="HH Badge"
              className="absolute inset-0 w-full h-full object-contain p-3.5"
              style={{ objectPosition: "center" }}
              draggable={false}
              loading="eager"
            />
          </div>
        )}

        {/* Bottom Section Background with Palm Trees */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[180px] border-t-2 overflow-hidden z-0"
          style={{
            backgroundColor: themeConfig.secondaryBgColor,
            borderColor: themeConfig.accentColor,
          }}
        >
          {showPalmTrees && (
            <div className="absolute -inset-x-6 -inset-y-12 opacity-20">
              {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> required for html-to-image export reliability */}
              <img
                src="/footer-trees.png?v=2"
                alt="Palm trees background"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: "center" }}
                draggable={false}
                loading="eager"
              />
            </div>
          )}
        </div>

        {/* Bottom Strip Content Container - Flowing Flex Column with Optimized Spacing & Width */}
        <div
          className="absolute z-10 flex flex-col justify-end gap-1.5 max-w-[580px]"
          style={{
            bottom: "16px",
            left: stripX,
          }}
        >
          {/* Name & Twitter Handle */}
          {hasNameOrHandle && (
            <div>
              {displayName && (
                <p
                  className="text-[20px] md:text-[22px] font-bold uppercase leading-snug tracking-tight truncate"
                  style={{
                    color: readable.name,
                    fontFamily: FONT_FAMILIES[themeConfig.font],
                    textShadow: `0 1px 0 rgba(0,0,0,0.3), 0 3px 10px rgba(0,0,0,0.35)`,
                  }}
                >
                  {displayName}
                </p>
              )}
              {displayTwitter && (
                <p
                  className="text-[13px] md:text-[14px] font-semibold uppercase tracking-wide leading-tight whitespace-nowrap overflow-hidden text-ellipsis mt-0.5"
                  style={{
                    color: readable.handle,
                    fontFamily: FONT_FAMILIES.ui,
                  }}
                >
                  {displayTwitter}
                </p>
              )}
            </div>
          )}

          {/* Brand Tagline Line */}
          <p
            className="text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap opacity-85"
            style={{
              color: themeConfig.textColor,
              fontFamily: FONT_FAMILIES.ui,
            }}
          >
            #FrameInGoa 2026
          </p>

          {/* Tech Stack Pills */}
          {displayTechStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {displayTechStack.slice(0, 4).map((tech, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 text-[11px] font-bold border shadow-md"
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
              {displayTechStack.length > 4 && (
                <span
                  className="px-2.5 py-1 text-[11px] font-bold border shadow-md opacity-70"
                  style={{
                    color: themeConfig.textColor,
                    borderColor: themeConfig.accentColor,
                    fontFamily: FONT_FAMILIES.ui,
                  }}
                >
                  +{displayTechStack.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Builder Title (Role) - below Tech Stack */}
          {showBuilderTitle && (
            <p
              className="text-[13px] md:text-[14px] font-extrabold uppercase tracking-wider opacity-95 truncate pt-0.5"
              style={{
                color: themeConfig.accentColor,
                fontFamily: FONT_FAMILIES[themeConfig.font],
              }}
            >
              ◆ {displayTitle}
            </p>
          )}
        </div>

        {/* Team Member Tags - row below the photo window */}
        {showTeamTags && (
          <>
            {[0, 1, 2].map(
              (slot) =>
                filledTags[slot] && (
                  <div
                    key={filledTags[slot].id}
                    className="absolute z-20 w-[170px] h-10 flex items-center justify-center border-2 shadow-lg"
                    style={{
                      bottom: "196px",
                      ...(slot === 1
                        ? { left: "50%", marginLeft: "-85px" }
                        : slot === 0
                          ? { left: "56px" }
                          : { right: "56px" }),
                      backgroundColor: themeConfig.secondaryBgColor,
                      borderColor: themeConfig.accentColor,
                    }}
                  >
                    <p
                      className="text-[11px] font-bold uppercase tracking-wide"
                      style={{
                        color: themeConfig.textColor,
                        fontFamily: FONT_FAMILIES.ui,
                      }}
                    >
                      {filledTags[slot].name}
                    </p>
                  </div>
                )
            )}
          </>
        )}

        {/* QR Code corner */}
        {qrEnabled && qrDataUrl && (
          <div
            className="absolute z-20 bg-white p-2 border-2 shadow-lg"
            style={{
              ...QR_POSITION[qrCorner],
              borderColor: themeConfig.accentColor,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> required for html-to-image export reliability */}
            <img
              src={qrDataUrl}
              alt="QR code"
              className="w-full h-full"
              draggable={false}
              loading="eager"
            />
          </div>
        )}
      </div>
    </div>
  );
}