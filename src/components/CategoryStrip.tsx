"use client";

import React, { useRef } from "react";
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flower2,
  KeyRound,
  MapPin,
  ScrollText,
  Smile,
  Sparkles,
} from "lucide-react";
import {
  GIFT_CATEGORIES,
  SECTION_JUMPS,
  type GiftCategoryId,
  type SectionTargetId,
} from "@/data/eventData";

interface CategoryStripProps {
  activeCategory: GiftCategoryId;
  activeSection: SectionTargetId | null;
  onSelectCategory: (category: GiftCategoryId) => void;
  onJumpToSection: (sectionId: SectionTargetId) => void;
}

const GIFT_ICON_MAP = {
  Sparkles,
  BookOpen,
  Smile,
  KeyRound,
  Coffee,
  Flower2,
} as const;

const SECTION_ICON_MAP = {
  MapPin,
  Calendar,
  ScrollText,
} as const;

export function CategoryStrip({
  activeCategory,
  activeSection,
  onSelectCategory,
  onJumpToSection,
}: CategoryStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (delta: number) => {
    scrollerRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="border-b border-[#EFE6DD] bg-[#FFFDF9]">
      <div className="relative mx-auto flex max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        {/* Left Scroll Chevron (Desktop) */}
        <button
          type="button"
          onClick={() => scrollByAmount(-240)}
          aria-label="Scroll categories left"
          className="mr-2 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EFE6DD] bg-white text-[#1B4332] shadow-sm transition-transform hover:scale-105 md:flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Scrollable Gift Category + Section Jump Strip */}
        <div
          ref={scrollerRef}
          className="no-scrollbar flex flex-1 items-center gap-6 overflow-x-auto py-3 sm:gap-7"
          role="tablist"
          aria-label="Gift categories and event sections"
        >
          {GIFT_CATEGORIES.map((category) => {
            const Icon = GIFT_ICON_MAP[category.iconName];
            const isActive =
              activeSection === null && activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`group relative flex shrink-0 flex-col items-center gap-1.5 pb-2 pt-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] ${
                  isActive
                    ? "text-[#1B4332]"
                    : "text-[#5C635E] hover:text-[#1B4332]"
                }`}
              >
                <Icon
                  className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive
                      ? "text-[#C1121F]"
                      : "text-[#5C635E] group-hover:text-[#1B4332]"
                  }`}
                  strokeWidth={isActive ? 2.25 : 1.75}
                />
                <span className="whitespace-nowrap text-[12px] font-semibold tracking-tight">
                  {category.label}
                </span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-all duration-200 ${
                    isActive
                      ? "scale-x-100 bg-[#C1121F]"
                      : "scale-x-0 bg-[#EFE6DD] group-hover:scale-x-100"
                  }`}
                />
              </button>
            );
          })}

          {/* Clear Visual Separator between Gift Filters & Page Sections */}
          <span
            aria-hidden="true"
            className="h-8 w-px shrink-0 bg-[#EFE6DD]"
          />

          {SECTION_JUMPS.map((jump) => {
            const Icon = SECTION_ICON_MAP[jump.iconName];
            const isActive = activeSection === jump.id;

            return (
              <button
                key={jump.id}
                type="button"
                onClick={() => onJumpToSection(jump.id)}
                className={`group relative flex shrink-0 flex-col items-center gap-1.5 pb-2 pt-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] ${
                  isActive
                    ? "text-[#1B4332]"
                    : "text-[#5C635E] hover:text-[#1B4332]"
                }`}
              >
                <Icon
                  className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive
                      ? "text-[#1B4332]"
                      : "text-[#5C635E] group-hover:text-[#1B4332]"
                  }`}
                  strokeWidth={isActive ? 2.25 : 1.75}
                />
                <span className="whitespace-nowrap text-[12px] font-semibold tracking-tight">
                  {jump.label}
                </span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-all duration-200 ${
                    isActive
                      ? "scale-x-100 bg-[#1B4332]"
                      : "scale-x-0 bg-[#EFE6DD] group-hover:scale-x-100"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Scroll Chevron (Desktop) */}
        <button
          type="button"
          onClick={() => scrollByAmount(240)}
          aria-label="Scroll categories right"
          className="ml-2 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EFE6DD] bg-white text-[#1B4332] shadow-sm transition-transform hover:scale-105 md:flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
