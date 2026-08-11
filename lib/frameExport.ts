"use client";

import { toPng } from "html-to-image";

interface ExportOptions {
  highRes?: boolean;
}

// 1x1 transparent GIF, used as a fallback so a single unreadable image
// degrades gracefully instead of failing the whole export.
const TRANSPARENT_GIF =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function validateDataUrl(dataUrl: string): void {
  if (!dataUrl || dataUrl === "data:,") {
    throw new Error("Generated image is empty");
  }
}

/**
 * Wait until every image inside the frame has finished loading (or failed),
 * with a timeout so the export never hangs on a stalled resource.
 */
function waitForImages(frameElement: HTMLElement, timeoutMs = 5000): Promise<void> {
  const images = Array.from(frameElement.querySelectorAll("img"));
  if (images.length === 0) return Promise.resolve();

  return new Promise((resolve) => {
    let pending = images.length;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    const onSettle = () => {
      pending -= 1;
      if (pending === 0) finish();
    };
    const timer = setTimeout(finish, timeoutMs);

    images.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        onSettle();
        return;
      }
      img.addEventListener("load", onSettle, { once: true });
      img.addEventListener("error", onSettle, { once: true });
    });
  });
}

async function renderFrame(
  frameElement: HTMLElement,
  options: ExportOptions = {}
): Promise<string> {
  const { highRes = false } = options;

  // Wait for fonts and images so the export matches the on-screen frame
  await Promise.all([document.fonts.ready, waitForImages(frameElement)]);

  const dataUrl = await toPng(frameElement, {
    quality: 1,
    pixelRatio: highRes ? 4 : 2, // HD: 4x, Normal: 2x
    width: frameElement.offsetWidth,
    height: frameElement.offsetHeight,
    cacheBust: false,
    skipFonts: true,
    includeQueryParams: true,
    imagePlaceholder: TRANSPARENT_GIF,
    style: {
      transform: "scale(1)",
      transformOrigin: "top left",
    },
  });

  validateDataUrl(dataUrl);
  return dataUrl;
}

export async function exportFrameAsPng(
  frameElement: HTMLElement,
  filename: string = "hh-goa-frame.png",
  highRes: boolean = false
): Promise<void> {
  try {
    const dataUrl = await renderFrame(frameElement, { highRes });

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error("Export error details:", err);
    const message =
      err instanceof Error ? err.message : JSON.stringify(err) || String(err);
    throw new Error(`Failed to export frame: ${message || "unknown error"}`);
  }
}

export async function getFrameAsDataUrl(
  frameElement: HTMLElement,
  highRes: boolean = false
): Promise<string> {
  try {
    return await renderFrame(frameElement, { highRes });
  } catch (err) {
    console.error("Data URL generation error details:", err);
    const message =
      err instanceof Error ? err.message : JSON.stringify(err) || String(err);
    throw new Error(
      `Failed to generate frame data URL: ${message || "unknown error"}`
    );
  }
}

export async function copyFrameToClipboard(
  frameElement: HTMLElement
): Promise<void> {
  if (
    typeof navigator.clipboard?.write !== "function" ||
    typeof ClipboardItem === "undefined"
  ) {
    throw new Error(
      "Clipboard image support is not available in this browser. Try downloading instead."
    );
  }

  try {
    const dataUrl = await renderFrame(frameElement);

    // Convert data URL to blob
    const response = await fetch(dataUrl);
    const blob = await response.blob();

    // Write to clipboard
    await navigator.clipboard.write([
      new ClipboardItem({
        [blob.type]: blob,
      }),
    ]);
  } catch (err) {
    console.error("Clipboard copy error:", err);
    throw new Error(
      `Failed to copy to clipboard: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}
