"use client";

import { FrameTheme } from "@/types";
import { getAllThemes } from "@/lib/themes";
import { useState } from "react";

interface ThemeSelectorProps {
  selectedTheme: FrameTheme;
  onThemeChange: (theme: FrameTheme) => void;
}

export function ThemeSelector({ selectedTheme, onThemeChange }: ThemeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const themes = getAllThemes();
  const currentTheme = themes.find(t => t.id === selectedTheme);

  return (
    <div className="relative">
      <label className="block font-ui text-white text-xs uppercase mb-2 opacity-70">
        Frame Theme
      </label>
      
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-black/20 border-2 border-primary text-white font-ui font-bold text-sm uppercase flex items-center justify-between hover:border-accent transition-all"
      >
        <span>{currentTheme?.name || "Classic HH"}</span>
        <span className={`transform transition-transform ${isOpen ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-bg-primary border-2 border-primary shadow-lg max-h-80 overflow-y-auto">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => {
                onThemeChange(theme.id);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 text-left font-ui font-bold text-sm uppercase border-b border-primary/30 last:border-b-0 transition-all ${
                theme.id === selectedTheme
                  ? "bg-primary text-bg-primary"
                  : "bg-black/10 text-white hover:bg-primary/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{theme.name}</span>
                {/* Color Preview */}
                <div className="flex gap-1">
                  <div 
                    className="w-4 h-4 border border-white/50" 
                    style={{ backgroundColor: theme.bgColor }}
                  />
                  <div 
                    className="w-4 h-4 border border-white/50" 
                    style={{ backgroundColor: theme.accentColor }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
