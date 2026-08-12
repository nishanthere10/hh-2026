"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-4 md:px-8 overflow-hidden">
      {/* Sunrise background image - shifted slightly upward */}
      <div className="absolute inset-x-0 -top-10 bottom-0">
        <Image
          src="/sun-rise.png?v=2"
          alt=""
          fill
          className="object-cover"
          unoptimized
        />
      </div>
      {/* Scrim to keep text readable */}
      <div className="absolute inset-0 bg-bg-primary/60" />

      <div className="relative max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Title */}
          <div className="relative justify-self-center lg:justify-self-start">
            {/* Main Hero Title - "HACKER HOUSE" */}
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-tight tracking-tight">
              HACKER
              <br />
              HOUSE
            </h1>

            {/* Pink "GOA" badge — parked clear of the last word's top-right corner */}
            <span className="absolute -top-4 md:-top-6 left-full ml-3 md:ml-5 font-display text-2xl md:text-4xl lg:text-5xl font-black text-accent uppercase tracking-tight whitespace-nowrap">
              GOA
            </span>

            {/* Year badge — bottom-right, clear of the last line */}
            <span className="absolute -bottom-3 md:-bottom-5 left-full ml-3 md:ml-5 font-accent text-primary text-lg md:text-xl whitespace-nowrap">
              2026
            </span>
          </div>

          {/* Right: Subtitle, copy, CTA */}
          <div className="text-center lg:text-left">
            <h2 className="font-display text-2xl md:text-3xl font-black text-white uppercase mb-6 tracking-tight">
              Frame Generator
            </h2>

            <p className="text-base md:text-lg font-ui text-white max-w-lg mx-auto lg:mx-0 leading-relaxed mb-10">
              Upload your photo and get an exclusive Hacker House Goa 2026 frame.
              Download and share to X with{" "}
              <span className="text-accent font-bold">#HHGoa2026</span>.
            </p>

            {/* Upload CTA - scrolls to upload section */}
            <button
              onClick={() => {
                const uploadSection = document.getElementById("frame");
                uploadSection?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-3 px-12 py-4 bg-primary text-bg-primary font-ui font-bold text-lg uppercase border-2 border-solid border-primary hover:bg-accent hover:border-accent hover:text-bg-primary transition-all duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              [ START FRAMING ]
              <ArrowDown className="w-5 h-5 transition-transform duration-200 group-hover:translate-y-1" />
            </button>

            {/* Decorative graphics — visible brutalist markers */}
            <div className="mt-12 flex justify-center lg:justify-start items-end gap-8 pointer-events-none" aria-hidden="true">
              <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-dashed border-primary opacity-50" />
              <div className="w-8 h-24 md:w-10 md:h-32 border-l-2 border-accent opacity-60" />
              <div className="w-12 h-12 md:w-16 md:h-16 border-2 border-dashed border-accent opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
