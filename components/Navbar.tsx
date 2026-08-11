"use client";

import { useState } from "react";
import { Frame, Share2, Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const linkClass =
    "group relative inline-flex items-center gap-2 px-1 py-1 text-sm font-ui text-white uppercase transition-colors duration-200 hover:text-primary focus:text-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer";

  const underline = (
    <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100" />
  );

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex fixed top-0 inset-x-0 z-50 px-8 py-6 items-center justify-between bg-transparent">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 cursor-pointer"
          aria-label="Back to top"
        >
          <span className="text-xs tracking-wider text-primary font-accent">
            HH
          </span>
        </button>
        <div className="flex gap-8">
          <button onClick={() => scrollTo("frame")} className={linkClass}>
            <Frame className="w-4 h-4" />
            Frame
            {underline}
          </button>
          <button onClick={() => scrollTo("share")} className={linkClass}>
            <Share2 className="w-4 h-4" />
            Share
            {underline}
          </button>
        </div>
      </nav>

      {/* Mobile Navbar — logo + slide-down menu */}
      <div className="md:hidden fixed top-0 inset-x-0 z-50 bg-bg-primary/95 backdrop-blur-sm border-b border-primary/30">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            aria-label="Back to top"
          >
            <span className="text-xs tracking-wider text-primary font-accent">
              HH
            </span>
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center p-2 text-white hover:text-primary transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-4 pb-4">
            <button
              onClick={() => scrollTo("frame")}
              className="inline-flex items-center gap-2 px-2 py-2 text-left text-sm font-ui text-white uppercase hover:text-primary transition-colors"
            >
              <Frame className="w-4 h-4" /> Frame
            </button>
            <button
              onClick={() => scrollTo("share")}
              className="inline-flex items-center gap-2 px-2 py-2 text-left text-sm font-ui text-white uppercase hover:text-primary transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
