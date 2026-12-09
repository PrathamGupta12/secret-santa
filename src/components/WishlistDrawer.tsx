"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Heart, Sparkles, Trash2, X } from "lucide-react";
import type { GiftExperienceItem } from "@/data/eventData";
import { CardMedia } from "./CardMedia";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedItems: GiftExperienceItem[];
  onRemoveItem: (id: string) => void;
  onSelectItem: (item: GiftExperienceItem) => void;
  onOpenRegistration: () => void;
  isRegistered: boolean;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  savedItems,
  onRemoveItem,
  onSelectItem,
  onOpenRegistration,
  isRegistered,
}: WishlistDrawerProps) {
  const [copiedHints, setCopiedHints] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleCopyHints = async () => {
    if (savedItems.length === 0) return;
    const summary = savedItems
      .map((item) => `• ${item.title} (${item.priceDisplay})`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(
        `My Eulim Secret Santa 2026 Hint List:\n${summary}`
      );
      setCopiedHints(true);
      window.setTimeout(() => setCopiedHints(false), 1800);
    } catch {
      setCopiedHints(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wishlist-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B4332]/35 backdrop-blur-xs"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#EFE6DD] bg-[#FFFDF9]"
            style={{ boxShadow: "var(--shadow-modal)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EFE6DD] bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 fill-[#C1121F] text-[#C1121F]" />
                <div>
                  <h2
                    id="wishlist-drawer-title"
                    className="font-display text-base font-bold text-[#1B4332]"
                  >
                    My Secret Santa Hints
                  </h2>
                  <p className="text-xs text-[#5C635E] tabular-nums">
                    {savedItems.length}{" "}
                    {savedItems.length === 1 ? "saved item" : "saved items"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist drawer"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C635E] hover:bg-[#F7F3EB] hover:text-[#1B4332]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {savedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F3EB] text-[#C1121F]">
                    <Heart className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#1B4332]">
                    No gift hints saved yet
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#5C635E]">
                    Tap the heart icon on any gift drop or lab gadget to build a
                    hint list for your assigned Secret Santa.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#EFE6DD] bg-white p-3 transition-shadow hover:shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectItem(item);
                        }}
                        className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-[#EFE6DD] bg-[#F7F3EB]"
                      >
                        <CardMedia
                          imageUrl={item.imageUrl}
                          alt={item.title}
                          artwork={item.artwork}
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectItem(item);
                          }}
                          className="block truncate text-left font-display text-sm font-semibold text-[#1B4332] hover:text-[#C1121F]"
                        >
                          {item.title}
                        </button>
                        <p className="truncate text-xs text-[#5C635E]">
                          {item.categoryLabel}
                        </p>
                        <p className="mt-1 text-xs font-bold tabular-nums text-[#1E2420]">
                          {item.priceDisplay}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5C635E] transition-colors hover:bg-[#C1121F]/10 hover:text-[#C1121F]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="space-y-2.5 border-t border-[#EFE6DD] bg-white p-5">
              {savedItems.length > 0 && (
                <button
                  type="button"
                  onClick={handleCopyHints}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#1B4332]/25 bg-[#FFFDF9] px-5 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F7F3EB]"
                >
                  {copiedHints ? (
                    <>
                      <Check className="h-4 w-4 text-[#1B4332]" />
                      <span>Copied Hint List!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Hints for My Santa</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRegistration();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isRegistered
                    ? "View My Secret Santa Ticket"
                    : "Register & Lock My Hints"}
                </span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
