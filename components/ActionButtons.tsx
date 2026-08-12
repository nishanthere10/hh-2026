"use client";

import { useCallback, useState } from "react";
import {
  exportFrameAsPng,
  copyFrameToClipboard,
} from "@/lib/frameExport";
import { shareFrameToX, ShareUnsupportedError } from "@/lib/shareUtils";
import { ErrorBanner, SuccessBanner, ProgressBanner } from "./StatusBanner";

interface ActionButtonsProps {
  frameElement: HTMLElement | null;
  isExporting: boolean;
  onExportStart: () => void;
  onExportEnd: () => void;
}

export function ActionButtons({
  frameElement,
  isExporting,
  onExportStart,
  onExportEnd,
}: ActionButtonsProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [highRes, setHighRes] = useState(false);
  const [exportProgress, setExportProgress] = useState<string>("");

  const showSuccess = useCallback((message: string) => {
    setSuccess(message);
    setExportProgress("");
    setTimeout(() => setSuccess(null), 3000);
  }, []);

  const showError = useCallback((message: string) => {
    setError(message);
    setExportProgress("");
  }, []);

  const handleDownload = useCallback(async () => {
    if (!frameElement) return;

    onExportStart();
    setError(null);
    setExportProgress("Preparing frame...");

    try {
      setExportProgress(highRes ? "Rendering HD (4x)..." : "Rendering frame...");
      await exportFrameAsPng(frameElement, "hh-goa-frame.png", highRes);
      showSuccess(
        `Frame downloaded successfully in ${highRes ? "HD" : "Normal"} quality!`
      );
    } catch (err) {
      console.error("Download failed:", err);
      showError("Download failed. Please try again.");
    } finally {
      onExportEnd();
    }
  }, [frameElement, onExportStart, onExportEnd, highRes, showSuccess, showError]);

  const handleShare = useCallback(async () => {
    if (!frameElement) return;

    setError(null);
    setExportProgress("Preparing share...");

    try {
      const result = await shareFrameToX(
        frameElement,
        "I'm attending Hacker House Goa 2026! #HHGoa2026"
      );
      if (result === "shared") {
        showSuccess("Share dialog opened — post your frame!");
      } else {
        showSuccess("Frame copied to clipboard — paste it into your post!");
      }
    } catch (err) {
      console.error("Share failed:", err);
      if (err instanceof Error && err.name === "AbortError") {
        setExportProgress("");
        return;
      }
      if (err instanceof ShareUnsupportedError) {
        showError(
          "Sharing isn't supported in this browser. Try the Download or Copy buttons instead."
        );
      } else {
        showError("Share failed. Please try downloading instead.");
      }
    }
  }, [frameElement, showSuccess, showError]);

  const handleCopy = useCallback(async () => {
    if (!frameElement) return;

    setError(null);
    setExportProgress("Copying to clipboard...");

    try {
      await copyFrameToClipboard(frameElement);
      showSuccess("Frame copied to clipboard! Paste anywhere.");
    } catch (err) {
      console.error("Copy failed:", err);
      showError("Copy failed. Please try downloading instead.");
    }
  }, [frameElement, showSuccess, showError]);

  return (
    <section id="share" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-content mx-auto">
        {/* Error/Success Messages */}
        {error && <ErrorBanner>{error}</ErrorBanner>}

        {success && <SuccessBanner>{success}</SuccessBanner>}

        {/* Export Progress Indicator */}
        {exportProgress && !success && !error && (
          <ProgressBanner>{exportProgress}</ProgressBanner>
        )}

        {/* HD Quality Toggle */}
        <div className="mb-8 flex items-center justify-center gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={highRes}
              onChange={(e) => setHighRes(e.target.checked)}
              className="w-5 h-5 border-2 border-primary bg-bg-primary checked:bg-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            />
            <span className="font-ui text-white text-sm uppercase">
              HD Export (4x Resolution)
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <button
            onClick={handleDownload}
            disabled={!frameElement || isExporting}
            className="w-full px-8 py-4 bg-primary text-bg-primary font-ui font-bold text-button uppercase border-2 border-solid border-primary hover:bg-accent hover:border-accent hover:text-bg-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            {isExporting ? (
              <>
                DOWNLOADING<span className="animate-terminal-blink">_</span>
              </>
            ) : (
              `[ DOWNLOAD ${highRes ? "HD" : ""} ]`
            )}
          </button>

          <button
            onClick={handleCopy}
            disabled={!frameElement || isExporting}
            className="w-full px-8 py-4 bg-primary text-bg-primary font-ui font-bold text-button uppercase border-2 border-solid border-primary hover:bg-accent hover:border-accent hover:text-bg-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            [ COPY ]
          </button>

          <button
            onClick={handleShare}
            disabled={!frameElement || isExporting}
            className="w-full px-8 py-4 bg-accent text-bg-primary font-ui font-bold text-button uppercase border-2 border-solid border-accent hover:bg-primary hover:border-primary hover:text-bg-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            [ SHARE TO X ]
          </button>
        </div>
      </div>
    </section>
  );
}
