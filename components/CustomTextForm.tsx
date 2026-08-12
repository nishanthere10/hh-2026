"use client";

import { CustomText } from "@/types";
import { getRandomTitle, TECH_TAGS } from "@/lib/titleGenerator";
import { useState } from "react";

interface CustomTextFormProps {
  customText: CustomText;
  onUpdate: (text: CustomText) => void;
}

export function CustomTextForm({ customText, onUpdate }: CustomTextFormProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleRandomTitle = () => {
    onUpdate({ ...customText, title: getRandomTitle() });
  };

  const handleAddTechTag = (tag: string) => {
    if (!customText.techStack.includes(tag)) {
      onUpdate({
        ...customText,
        techStack: [...customText.techStack, tag],
      });
    }
  };

  const handleRemoveTechTag = (index: number) => {
    const newTechStack = [...customText.techStack];
    newTechStack.splice(index, 1);
    onUpdate({ ...customText, techStack: newTechStack });
  };

  return (
    <div className="border-2 border-primary/30 bg-black/10">
      {/* Header */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-primary/10 transition-all"
      >
        <span className="font-ui text-primary text-xs font-bold uppercase tracking-wider">
          Personalize Frame
        </span>
        <span className={`transform transition-transform text-primary ${isExpanded ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {/* Form Content */}
      {isExpanded && (
        <div className="p-4 space-y-4 border-t border-primary/20">
          {/* Name Input */}
          <div>
            <label className="block font-ui text-white text-xs uppercase mb-2 opacity-70">
              Your Name / Alias
            </label>
            <input
              type="text"
              value={customText.name}
              onChange={(e) => onUpdate({ ...customText, name: e.target.value })}
              placeholder="Satoshi Nakamoto"
              className="w-full px-4 py-2 bg-black/20 border-2 border-primary/50 text-white font-ui text-sm focus:border-primary focus:outline-none"
              maxLength={40}
            />
          </div>

          {/* Twitter Handle */}
          <div>
            <label className="block font-ui text-white text-xs uppercase mb-2 opacity-70">
              Twitter / X Handle
            </label>
            <div className="flex items-center">
              <span className="px-3 py-2 bg-primary/20 border-2 border-primary/50 border-r-0 text-primary font-ui font-bold text-sm">
                @
              </span>
              <input
                type="text"
                value={customText.twitter}
                onChange={(e) => onUpdate({ ...customText, twitter: e.target.value.replace('@', '') })}
                placeholder="username"
                className="flex-1 px-4 py-2 bg-black/20 border-2 border-primary/50 text-white font-ui text-sm focus:border-primary focus:outline-none"
                maxLength={30}
              />
            </div>
          </div>

          {/* Title Input with Random Button */}
          <div>
            <label className="block font-ui text-white text-xs uppercase mb-2 opacity-70">
              Builder Title
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customText.title}
                onChange={(e) => onUpdate({ ...customText, title: e.target.value })}
                placeholder="ELITE HACKER"
                className="flex-1 px-4 py-2 bg-black/20 border-2 border-primary/50 text-white font-ui text-sm uppercase focus:border-primary focus:outline-none"
                maxLength={35}
              />
              <button
                onClick={handleRandomTitle}
                className="px-4 py-2 bg-accent text-bg-primary font-ui font-bold text-sm border-2 border-accent hover:bg-primary hover:border-primary transition-all"
                title="Random title"
              >
                🎲
              </button>
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div>
            <label className="block font-ui text-white text-xs uppercase mb-2 opacity-70">
              Tech Stack
            </label>
            
            {/* Quick Add Pills */}
            <div className="flex flex-wrap gap-2 mb-3">
              {TECH_TAGS.map((tag) => (
                <button
                  key={tag.value}
                  onClick={() => handleAddTechTag(tag.value)}
                  disabled={customText.techStack.includes(tag.value)}
                  className={`px-3 py-1 font-ui text-xs font-bold border-2 transition-all ${
                    customText.techStack.includes(tag.value)
                      ? "bg-primary/20 border-primary/30 text-primary/50 cursor-not-allowed"
                      : "bg-black/20 border-primary/50 text-primary hover:bg-primary hover:text-bg-primary hover:border-primary"
                  }`}
                >
                  + {tag.label}
                </button>
              ))}
            </div>

            {/* Selected Tags Display */}
            {customText.techStack.length > 0 && (
              <div className="flex flex-wrap gap-2 p-3 bg-black/30 border-2 border-dashed border-primary/30">
                {customText.techStack.map((tag, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-1 bg-primary text-bg-primary font-ui text-xs font-bold border-2 border-primary"
                  >
                    <span>{tag}</span>
                    <button
                      onClick={() => handleRemoveTechTag(index)}
                      className="hover:text-accent transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {customText.techStack.length === 0 && (
              <p className="text-xs text-secondary-white opacity-50 italic">
                Click tags above to add to your stack
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
