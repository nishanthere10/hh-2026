import type { Metadata, Viewport } from "next";
import { Playfair_Display, Space_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { Agentation } from "agentation";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ui",
  display: "swap",
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HH Goa 2026 Frame Generator",
  description: "Generate your exclusive Hacker House Goa 2026 profile frame",
  applicationName: "HH Goa 2026 Frame Generator",
  openGraph: {
    title: "HH Goa 2026 Frame Generator",
    description:
      "Generate your exclusive Hacker House Goa 2026 profile frame and share with #FrameInGoa",
    type: "website",
    siteName: "Hacker House Goa",
  },
  twitter: {
    card: "summary_large_image",
    title: "HH Goa 2026 Frame Generator",
    description:
      "Generate your exclusive Hacker House Goa 2026 profile frame and share with #FrameInGoa",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#145C38",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${spaceMono.variable} ${pressStart.variable} bg-bg-primary antialiased`}
        suppressHydrationWarning
      >
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
