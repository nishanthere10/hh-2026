"use client";

import { TeamTag } from "@/types";
import { useState } from "react";

const SLOT_LABELS = ["PLAYER 1", "PLAYER 2", "PLAYER 3"];

interface TeamTagsPanelProps {
  enabled: boolean;
  tags: TeamTag[];
  onToggle: () => void;
  onUpdate: (index: number, name: string) => void;
}

export function TeamTagsPanel({
  enabled,
  tags,
  onToggle,
  onUpdate,
}: TeamTagsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border-2 border-primary/30 bg-black/10">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-primary/10 transition-all"
      >
        <span className="font-ui text-primary text-xs font-bold uppercase tracking-wider">
          Team Tags
        </span>
        <span className={`transform transition-transform text-primary ${isExpanded ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {isExpanded && (
        <div className="p-4 space-y-4 border-t border-primary/20">
          <div className="flex items-center justify-between">
            <span className="font-ui text-white text-xs uppercase opacity-70">
              Show names on frame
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

          {enabled && (
            <p className="text-xs text-secondary-white opacity-60 italic">
              Tags appear on the frame as soon as a name is typed.
            </p>
          )}

          {tags.map((tag, index) => (
            <div key={tag.id}>
              <label className="block font-ui text-white text-xs uppercase mb-2 opacity-70">
                {SLOT_LABELS[index]}
              </label>
              <input
                type="text"
                value={tag.name}
                onChange={(e) => onUpdate(index, e.target.value)}
                placeholder="Member name"
                className="w-full px-4 py-2 bg-black/20 border-2 border-primary/50 text-white font-ui text-sm focus:border-primary focus:outline-none"
                maxLength={24}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}