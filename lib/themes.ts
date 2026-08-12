import { ThemeConfig, FrameTheme } from "@/types";

export const FONT_FAMILIES: Record<ThemeConfig["font"], string> = {
  display: "var(--font-display), 'Times New Roman', serif",
  ui: "var(--font-ui), 'Courier New', monospace",
  accent: "var(--font-accent), 'Courier New', monospace",
};

export const FRAME_THEMES: Record<FrameTheme, ThemeConfig> = {
  classic: {
    id: "classic",
    name: "Classic HH",
    bgColor: "#FCEB2D", // Primary yellow
    borderColor: "#FF2A85", // Accent pink
    accentColor: "#FF2A85",
    textColor: "#FFFFFF",
    secondaryBgColor: "#0E452C", // Dark green
    font: "display",
  },
  terminal: {
    id: "terminal",
    name: "Terminal",
    bgColor: "#000000",
    borderColor: "#00FF00",
    accentColor: "#00FF00",
    textColor: "#00FF00",
    secondaryBgColor: "#001100",
    font: "ui",
  },
  sunset: {
    id: "sunset",
    name: "Goa Sunset",
    bgColor: "#FF6B35",
    borderColor: "#F7931E",
    accentColor: "#FFD23F",
    textColor: "#FFFFFF",
    secondaryBgColor: "#C1121F",
    font: "display",
  },
  pixel: {
    id: "pixel",
    name: "Pixel Art",
    bgColor: "#4ECDC4",
    borderColor: "#FF6B6B",
    accentColor: "#FFE66D",
    textColor: "#FFFFFF",
    secondaryBgColor: "#1A535C",
    font: "accent",
  },
  poster: {
    id: "poster",
    name: "Poster",
    bgColor: "#2D3142",
    borderColor: "#EF8354",
    accentColor: "#4F5D75",
    textColor: "#FFFFFF",
    secondaryBgColor: "#BFC0C0",
    font: "display",
  },
};

export function getTheme(themeId: FrameTheme): ThemeConfig {
  return FRAME_THEMES[themeId];
}

export function getAllThemes(): ThemeConfig[] {
  return Object.values(FRAME_THEMES);
}

function luminance(hex: string): number {
  const c = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const lin = (v: number) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// Pick the theme's own colors that stay clearly readable on the bottom strip
// background (secondaryBgColor), falling back to the accent color when it
// already meets contrast, so the text reads as on-brand.
export function getReadableTextColor(config: ThemeConfig): {
  name: string;
  handle: string;
} {
  const bg = config.secondaryBgColor;
  const name =
    contrastRatio(config.textColor, bg) >= contrastRatio(config.bgColor, bg)
      ? config.textColor
      : config.bgColor;
  const handle =
    contrastRatio(config.accentColor, bg) >= 3
      ? config.accentColor
      : name;
  return { name, handle };
}
