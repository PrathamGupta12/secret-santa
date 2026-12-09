"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Heart,
  Lightbulb,
  Star,
  Users,
  X,
} from "lucide-react";
import type { GiftExperienceItem } from "@/data/eventData";
import { CardMedia } from "./CardMedia";

interface DetailModalProps {
  item: GiftExperienceItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
}

export function DetailModal({
  item,
  isSaved,
  onClose,
  onToggleWishlist,
}: DetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B4332]/40 backdrop-blur-xs"
          />

          {/* Airbnb-style Elevated Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#EFE6DD] bg-white"
            style={{ boxShadow: "var(--shadow-modal)" }}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-[#EFE6DD] px-5 py-3.5">
              <span className="rounded-full bg-[#F7F3EB] px-3 py-1 text-xs font-semibold text-[#1B4332]">
                {item.categoryLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details modal"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C635E] transition-colors hover:bg-[#F7F3EB] hover:text-[#1B4332]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#EFE6DD] bg-[#F7F3EB]">
                <CardMedia
                  imageUrl={item.imageUrl}
                  alt={item.title}
                  artwork={item.artwork}
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FFFDF9]/95 px-3 py-1 text-xs font-bold text-[#1B4332] shadow-xs">
                  {item.badge}
                </span>
              </div>

              {/* Title & Rating */}
              <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2
                    id="detail-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-[#1B4332]"
                  >
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#5C635E]">{item.subtitle}</p>
                </div>

                <div className="flex items-center gap-1.5 rounded-xl border border-[#EFE6DD] bg-[#FFFDF9] px-3 py-1.5 text-sm font-semibold text-[#1E2420] tabular-nums">
                  <Star className="h-4 w-4 fill-[#C59B27] text-[#C59B27]" />
                  <span>{item.rating.toFixed(2)}</span>
                  <span className="text-xs font-normal text-[#5C635E]">
                    ({item.reviewCount})
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-[15px] leading-relaxed text-[#1E2420]">
                {item.description}
              </p>

              {/* Wings Compatibility */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C635E]">
                  <Users className="h-3.5 w-3.5 text-[#1B4332]" />
                  Recommended for:
                </span>
                {item.wings.map((wing) => (
                  <span
                    key={wing}
                    className="rounded-full border border-[#EFE6DD] bg-[#F7F3EB] px-2.5 py-0.5 text-xs font-medium text-[#1B4332]"
                  >
                    {wing}
                  </span>
                ))}
              </div>

              {/* Specs Checklist */}
              <div className="mt-5 rounded-xl border border-[#EFE6DD] bg-[#FFFDF9] p-4">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#5C635E]">
                  Why It&apos;s a Great Gift
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {item.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-sm text-[#1E2420]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Santa Clue Tip */}
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#0284C7]/20 bg-[#E0F2FE]/55 p-3.5 text-sm text-[#1B4332]">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <div>
                  <span className="font-semibold">Eulim Santa Tip: </span>
                  <span className="text-[#1E2420]">{item.santaTip}</span>
                </div>
              </div>
            </div>

            {/* Sticky Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE6DD] bg-[#FFFDF9] px-5 py-4 sm:px-6">
              <div>
                <div className="text-xs text-[#5C635E]">{item.dateLabel}</div>
                <div className="font-display text-lg font-bold text-[#1B4332] tabular-nums">
                  {item.priceDisplay}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(item.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    isSaved
                      ? "border border-[#1B4332] bg-[#1B4332] text-white"
                      : "bg-[#C1121F] text-white hover:bg-[#9B0E18]"
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Saved to My Hints</span>
                    </>
                  ) : (
                    <>
                      <Heart className="h-4 w-4" />
                      <span>Add to My Secret Santa Hints</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
