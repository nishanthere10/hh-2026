import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FCEB2D",
        accent: "#FF2A85",
        "bg-primary": "#145C38",
        "color-white": "#FFFFFF",
        "secondary-white": "#F5F5F5",
        "dark-green": "#0E452C",
        black: "#000000",
      },
      fontFamily: {
        display: ["var(--font-display)", "Times New Roman", "serif"],
        ui: ["var(--font-ui)", "Courier New", "monospace"],
        accent: ["var(--font-accent)", "Courier New", "monospace"],
      },
      fontSize: {
        // Typography scale from design spec
        'hero': ['clamp(4rem, 8vw, 8.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'section-title': ['clamp(3rem, 6vw, 4rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'component-title': ['clamp(1.5rem, 3vw, 2rem)', { lineHeight: '1.3' }],
        'metadata': ['clamp(0.75rem, 2vw, 0.875rem)', { lineHeight: '1.4' }],
        'button': ['clamp(0.875rem, 2vw, 1rem)', { lineHeight: '1.2' }],
        // Base sizes used across components
        'sm': ['0.875rem', { lineHeight: '1.4' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.5' }],
        // Extra large sizes for hero
        '9xl': ['8rem', { lineHeight: '1' }],
        '10xl': ['10rem', { lineHeight: '1' }],
        '11xl': ['12rem', { lineHeight: '1' }],
      },
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      lineHeight: {
        'tight': '1.1',
        'snug': '1.2',
        'normal': '1.4',
        'relaxed': '1.6',
      },
      letterSpacing: {
        'tight': '-0.02em',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
      },
      maxWidth: {
        'content': '80rem', // 1280px - Max content width from design spec
      },
      minHeight: {
        'screen': '100vh',
        'screen-safe': '100dvh',
      },
    },
  },
  plugins: [],
};

export default config;
