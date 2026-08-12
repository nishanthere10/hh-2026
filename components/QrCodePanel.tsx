"use client";

import { QrCorner } from "@/types";
import { useState } from "react";

const CORNERS: { id: QrCorner; label: string; hint: string }[] = [
  { id: "bottom-right", label: "BR", hint: "Bottom Right" },
  { id: "bottom-left", label: "BL", hint: "Bottom Left" },
];

interface QrCodePanelProps {
  enabled: boolean;
  corner: QrCorner;
  content: string;
  onToggle: () => void;
  onCornerChange: (corner: QrCorner) => void;
}

export function QrCodePanel({
  enabled,
  corner,
  content,
  onToggle,
  onCornerChange,
}: QrCodePanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border-2 border-primary/30 bg-black/10">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-primary/10 transition-all"
      >
        <span className="font-ui text-primary text-xs font-bold uppercase tracking-wider">
          QR Code
        </span>
        <span className={`transform transition-transform text-primary ${isExpanded ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {isExpanded && (
        <div className="p-4 space-y-4 border-t border-primary/20">
          <div className="flex items-center justify-between">
            <span className="font-ui text-white text-xs uppercase opacity-70">
              Show QR on frame
            </span>
            <button
              onClick={onToggle}
              aria-pressed={enabled}
              className={`px-4 py-2 font-ui font-bold text-xs uppercase border-2 border-solid transition-all ${
                enabled
                  ? "bg-primary text-bg-primary border-primary"
                  : "bg-black/20 text-primary border-primary/50 hover:border-primary"
              }`}
            >
              [ {enabled ? "ON" : "OFF"} ]
            </button>
          </div>

          <p className="text-xs text-secondary-white opacity-60">
            Encodes:{" "}
            <span className="font-bold text-primary break-all">{content}</span>
          </p>

          <div>
            <p className="font-ui text-white text-xs uppercase mb-2 opacity-70">
              Corner
            </p>
            <div className="grid grid-cols-4 gap-2">
              {CORNERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onCornerChange(c.id)}
                  title={c.hint}
                  aria-pressed={corner === c.id}
                  className={`px-2 py-2 font-ui font-bold text-xs uppercase border-2 border-solid transition-all ${
                    corner === c.id
                      ? "bg-primary text-bg-primary border-primary"
                      : "bg-black/20 text-primary border-primary/50 hover:border-primary"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}