"use client";

import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t-2 border-solid border-primary py-16 md:py-20 px-4 md:px-8 bg-black/20 mt-24 relative overflow-hidden">
      {/* Palm Trees Background */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <Image
          src="/footer-trees.png?v=2"
          alt="Palm trees background"
          fill
          className="object-cover"
          style={{ objectPosition: 'center' }}
          unoptimized
        />
      </div>

      {/* Content - with relative positioning to stay above background */}
      <div className="max-w-content mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-12">
          <div className="text-center md:text-left">
            <p className="font-display text-2xl md:text-3xl text-white font-black uppercase tracking-wider mb-2">
              HACKER HOUSE
            </p>
            <p className="font-ui text-primary text-sm font-bold uppercase mb-2">
              GOA 2026
            </p>
            <p className="font-ui text-secondary-white text-metadata">
              Frame Generator • Tropical Brutalism
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex flex-col gap-2">
              <p className="font-ui text-primary text-xs font-bold uppercase tracking-wider">
                CONNECT
              </p>
              <div className="flex gap-6">
                <a
                  href="https://x.com/hackerhousegoa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui text-white text-metadata uppercase hover:text-primary focus:text-primary transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  TWITTER/X
                </a>
                <span className="font-ui text-white text-metadata uppercase cursor-default">
                  WEBSITE
                </span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <p className="font-ui text-primary text-xs font-bold uppercase tracking-wider">
                HASHTAG
              </p>
              <p className="font-ui text-accent text-metadata font-bold">
                #FrameInGoa
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-primary/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-ui text-metadata text-secondary-white">
              © 2026 Hacker House. All rights reserved.
            </p>
            <p className="font-ui text-metadata text-secondary-white opacity-70">
              Built with Next.js • Tailwind CSS • TypeScript
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
