"use client";

import { getFrameAsDataUrl } from "./frameExport";

export type ShareResult = "shared" | "copied";

export class ShareUnsupportedError extends Error {
  constructor() {
    super("Sharing is not supported on this browser/device");
    this.name = "ShareUnsupportedError";
  }
}

/**
 * Share the rendered frame to X via the Web Share API when available.
 * Falls back to copying the image to the clipboard.
 * Throws ShareUnsupportedError when neither is available.
 */
export async function shareFrameToX(
  frameElement: HTMLElement,
  text: string = "I'm attending Hacker House Goa 2026! #FrameInGoa"
): Promise<ShareResult> {
  const dataUrl = await getFrameAsDataUrl(frameElement, false);
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const file = new File([blob], "hh-goa-frame.png", { type: "image/png" });

  const nav = navigator as Navigator & {
    canShare?: (data: ShareData) => boolean;
  };

  if (typeof navigator.share === "function" && nav.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], text });
    return "shared";
  }

  if (
    typeof navigator.clipboard?.write === "function" &&
    typeof ClipboardItem !== "undefined"
  ) {
    await navigator.clipboard.write([
      new ClipboardItem({ [blob.type]: blob }),
    ]);
    return "copied";
  }

  throw new ShareUnsupportedError();
}
