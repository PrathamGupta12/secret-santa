"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw, Star } from "lucide-react";
import type { GiftExperienceItem } from "@/data/eventData";
import { CardMedia } from "./CardMedia";

interface GiftExperienceGridProps {
  items: GiftExperienceItem[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectItem: (item: GiftExperienceItem) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  activeFilterSummary: string;
}

export function GiftExperienceGrid({
  items,
  wishlistIds,
  onToggleWishlist,
  onSelectItem,
  hasActiveFilters,
  onResetFilters,
  activeFilterSummary,
}: GiftExperienceGridProps) {
  return (
    <section
      id="gift-grid"
      className="mx-auto max-w-7xl scroll-mt-36 px-4 py-8 sm:px-6 lg:scroll-mt-24 lg:px-8"
    >
      {/* Section Header & Active Filter Pill */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#1B4332]">
            Popular Secret Santa Gift Ideas
          </h2>
          <p className="mt-1 text-sm text-[#5C635E]">
            {activeFilterSummary} •{" "}
            <span className="font-semibold text-[#1E2420] tabular-nums">
              {items.length} {items.length === 1 ? "idea" : "ideas"}
            </span>
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#EFE6DD] bg-white px-4 py-2 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#F7F3EB]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#C1121F]" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EFE6DD] bg-[#F7F3EB]/60 px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-[#1B4332]">
            No gift drops match this exact filter combo
          </p>
          <p className="mt-1 max-w-md text-sm text-[#5C635E]">
            Try broadening your budget range or switching back to &ldquo;All
            Wings&rdquo; to explore all Secret Santa ideas.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-full bg-[#C1121F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
          >
            Show all festive drops
          </button>
        </div>
      ) : (
        /* Airbnb 4-Column Responsive Card Grid */
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const isSaved = wishlistIds.includes(item.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.24) }}
                className="group flex cursor-pointer flex-col"
                onClick={() => onSelectItem(item)}
              >
                {/* Rounded 16px Visual Header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EFE6DD] bg-[#F7F3EB]">
                  <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.04]">
                    <CardMedia
                      imageUrl={item.imageUrl}
                      alt={item.title}
                      artwork={item.artwork}
                    />
                  </div>

                  {/* Top-Left Pill Badge */}
                  <span className="absolute left-3 top-3 rounded-full border border-[#EFE6DD]/80 bg-[#FFFDF9]/95 px-3 py-1 text-[11px] font-bold tracking-tight text-[#1B4332] shadow-xs backdrop-blur-xs">
                    {item.badge}
                  </span>

                  {/* Top-Right Interactive Heart / Wishlist Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(item.id);
                    }}
                    aria-label={
                      isSaved
                        ? `Remove ${item.title} from Secret Santa hints`
                        : `Save ${item.title} to Secret Santa hints`
                    }
                    aria-pressed={isSaved}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/85 backdrop-blur-xs transition-transform hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F]"
                  >
                    <Heart
                      className={`h-5 w-5 transition-colors ${
                        isSaved
                          ? "fill-[#C1121F] text-[#C1121F]"
                          : "fill-[#1E2420]/35 text-white hover:fill-[#1E2420]/55"
                      }`}
                    />
                  </button>
                </div>

                {/* Airbnb Card Metadata Rows */}
                <div className="mt-3 flex flex-col gap-0.5">
                  {/* Row 1: Title + Rating */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-1 font-display text-[15px] font-semibold text-[#1B4332] group-hover:text-[#C1121F] transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1 text-[13px] font-medium text-[#1E2420] tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-[#C59B27] text-[#C59B27]" />
                      <span>{item.rating.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Row 2: Subtitle / Category */}
                  <p className="line-clamp-1 text-[13.5px] text-[#5C635E]">
                    {item.subtitle}
                  </p>

                  {/* Row 3: Drop Date + Bold Price Range */}
                  <div className="mt-1 flex items-center justify-between text-[13.5px]">
                    <span className="text-[#5C635E]">{item.dateLabel}</span>
                    <span className="font-semibold text-[#1E2420] tabular-nums">
                      {item.priceDisplay}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
