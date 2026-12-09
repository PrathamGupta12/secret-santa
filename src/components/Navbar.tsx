"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Heart,
  Search,
  Snowflake,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BUDGET_OPTIONS,
  DATE_OPTIONS,
  WINGS,
  type BudgetOption,
  type DateOption,
  type WingOption,
} from "@/data/eventData";
import { EulimLogo } from "./EulimLogo";

interface NavbarProps {
  selectedWing: WingOption;
  onSelectWing: (wing: WingOption) => void;
  selectedDate: DateOption;
  onSelectDate: (date: DateOption) => void;
  selectedBudget: BudgetOption;
  onSelectBudget: (budget: BudgetOption) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenRegistration: () => void;
  isRegistered: boolean;
  participantCode?: string;
  snowEnabled: boolean;
  onToggleSnow: () => void;
  onApplySearchScroll: () => void;
}

type ActiveSegment = "wing" | "date" | "budget" | null;

export function Navbar({
  selectedWing,
  onSelectWing,
  selectedDate,
  onSelectDate,
  selectedBudget,
  onSelectBudget,
  wishlistCount,
  onOpenWishlist,
  onOpenRegistration,
  isRegistered,
  participantCode,
  snowEnabled,
  onToggleSnow,
  onApplySearchScroll,
}: NavbarProps) {
  const [activeSegment, setActiveSegment] = useState<ActiveSegment>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setActiveSegment(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveSegment(null);
        setMobileFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const hasActiveFilter =
    selectedWing !== "All Wings" ||
    selectedDate !== "Dec 2026" ||
    selectedBudget !== "₹200 – ₹500";

  return (
    <header className="sticky top-0 z-30 border-b border-[#EFE6DD] bg-[#FFFDF9]/95 backdrop-blur-md">
      {/* Subtle Christmas Ribbon Accent Bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#1B4332] via-[#C1121F] to-[#C59B27]"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand Mark */}
        <a
          href="#top"
          className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
          aria-label="Eulim Secret Santa Home"
        >
          <span className="hidden sm:inline-flex">
            <EulimLogo />
          </span>
          <span className="inline-flex sm:hidden">
            <EulimLogo compact />
          </span>
        </a>

        {/* Center: Airbnb 3-Segment Interactive Pill Bar (Desktop) */}
        <div ref={popoverRef} className="relative hidden lg:block">
          <div
            className="flex items-center rounded-full border border-[#EFE6DD] bg-white p-1.5 transition-shadow hover:shadow-[0_4px_14px_rgba(27,67,50,0.09)]"
            style={{ boxShadow: "var(--shadow-pill)" }}
          >
            <button
              type="button"
              onClick={() =>
                setActiveSegment(activeSegment === "wing" ? null : "wing")
              }
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-left text-[13px] font-semibold transition-colors ${
                activeSegment === "wing"
                  ? "bg-[#F7F3EB] text-[#1B4332]"
                  : "text-[#1E2420] hover:bg-[#F7F3EB]/70"
              }`}
            >
              <span className="max-w-[140px] truncate">
                {selectedWing === "All Wings" ? "Select Wing" : selectedWing}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#5C635E]" />
            </button>

            <span className="h-5 w-px bg-[#EFE6DD]" aria-hidden="true" />

            <button
              type="button"
              onClick={() =>
                setActiveSegment(activeSegment === "date" ? null : "date")
              }
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-left text-[13px] font-semibold transition-colors ${
                activeSegment === "date"
                  ? "bg-[#F7F3EB] text-[#1B4332]"
                  : "text-[#1E2420] hover:bg-[#F7F3EB]/70"
              }`}
            >
              <span className="max-w-[130px] truncate">{selectedDate}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#5C635E]" />
            </button>

            <span className="h-5 w-px bg-[#EFE6DD]" aria-hidden="true" />

            <button
              type="button"
              onClick={() =>
                setActiveSegment(activeSegment === "budget" ? null : "budget")
              }
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-left text-[13px] font-medium transition-colors ${
                activeSegment === "budget"
                  ? "bg-[#F7F3EB] text-[#1B4332]"
                  : "text-[#5C635E] hover:bg-[#F7F3EB]/70"
              }`}
            >
              <span className="tabular-nums">{selectedBudget}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#5C635E]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSegment(null);
                onApplySearchScroll();
              }}
              aria-label="Filter gift drops"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#C1121F] text-white transition-transform hover:scale-105 hover:bg-[#9B0E18] active:scale-95"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {/* Airbnb-style Floating Filter Popover */}
          <AnimatePresence>
            {activeSegment && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="absolute left-1/2 top-full z-40 mt-3 w-[360px] -translate-x-1/2 rounded-2xl border border-[#EFE6DD] bg-white p-4"
                style={{ boxShadow: "var(--shadow-modal)" }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#5C635E]">
                    {activeSegment === "wing" && "Filter by Science Wing"}
                    {activeSegment === "date" && "Filter by Event Date"}
                    {activeSegment === "budget" && "Filter by Gift Budget"}
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectWing("All Wings");
                        onSelectDate("Dec 2026");
                        onSelectBudget("₹200 – ₹500");
                      }}
                      className="text-xs font-semibold text-[#C1121F] hover:underline"
                    >
                      Reset all
                    </button>
                  )}
                </div>

                {activeSegment === "wing" && (
                  <div className="grid grid-cols-1 gap-1.5">
                    {WINGS.map((wing) => {
                      const active = selectedWing === wing;
                      return (
                        <button
                          key={wing}
                          type="button"
                          onClick={() => {
                            onSelectWing(wing);
                            setActiveSegment(null);
                          }}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "bg-[#1B4332] text-white"
                              : "bg-[#FFFDF9] text-[#1E2420] hover:bg-[#F7F3EB]"
                          }`}
                        >
                          <span>{wing}</span>
                          {active && <Sparkles className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeSegment === "date" && (
                  <div className="grid grid-cols-1 gap-1.5">
                    {DATE_OPTIONS.map((date) => {
                      const active = selectedDate === date;
                      return (
                        <button
                          key={date}
                          type="button"
                          onClick={() => {
                            onSelectDate(date);
                            setActiveSegment(null);
                          }}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "bg-[#1B4332] text-white"
                              : "bg-[#FFFDF9] text-[#1E2420] hover:bg-[#F7F3EB]"
                          }`}
                        >
                          <span>{date}</span>
                          {active && <Sparkles className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeSegment === "budget" && (
                  <div className="grid grid-cols-1 gap-1.5">
                    {BUDGET_OPTIONS.map((budget) => {
                      const active = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => {
                            onSelectBudget(budget);
                            setActiveSegment(null);
                          }}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium tabular-nums transition-colors ${
                            active
                              ? "bg-[#1B4332] text-white"
                              : "bg-[#FFFDF9] text-[#1E2420] hover:bg-[#F7F3EB]"
                          }`}
                        >
                          <span>{budget}</span>
                          {active && <Sparkles className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Snowfall Toggle, Join CTA & Wishlist Drawer */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Snowfall Mode Toggle */}
          <button
            type="button"
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
            title={snowEnabled ? "Disable Snowfall Mode" : "Enable Snowfall Mode"}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
              snowEnabled
                ? "border-[#0284C7]/40 bg-[#E0F2FE] text-[#1B4332]"
                : "border-[#EFE6DD] bg-white text-[#5C635E] hover:bg-[#F7F3EB]"
            }`}
          >
            <Snowflake
              className={`h-4 w-4 ${
                snowEnabled ? "text-[#0284C7]" : "text-[#5C635E]"
              }`}
            />
            <span className="hidden md:inline">
              {snowEnabled ? "Snowfall On" : "Snowfall"}
            </span>
          </button>

          {/* Join Secret Santa / My Ticket CTA */}
          <button
            type="button"
            onClick={onOpenRegistration}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all sm:px-4 sm:text-[13px] ${
              isRegistered
                ? "border border-[#1B4332]/20 bg-[#1B4332] text-white hover:bg-[#143326]"
                : "bg-[#C1121F] text-white shadow-sm hover:bg-[#9B0E18]"
            }`}
          >
            {isRegistered ? (
              <>
                <Ticket className="h-4 w-4 text-[#D4A373]" />
                <span className="hidden sm:inline tabular-nums">
                  {participantCode}
                </span>
                <span className="sm:hidden">Ticket</span>
              </>
            ) : (
              <span>Join Secret Santa</span>
            )}
          </button>

          {/* Wishlist / Hints Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open My Wishlist (${wishlistCount} saved)`}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-[#EFE6DD] bg-white px-3 py-2 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#F7F3EB] sm:px-3.5 sm:text-[13px]"
          >
            <Heart
              className={`h-4 w-4 ${
                wishlistCount > 0
                  ? "fill-[#C1121F] text-[#C1121F]"
                  : "text-[#1B4332]"
              }`}
            />
            <span className="hidden sm:inline">My Wishlist</span>
            {wishlistCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C1121F] px-1.5 text-[11px] font-bold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Compact Airbnb Filter Pill */}
      <div className="border-t border-[#EFE6DD]/70 px-4 py-2.5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileFilterOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-full border border-[#EFE6DD] bg-white px-4 py-2 text-left"
          style={{ boxShadow: "var(--shadow-pill)" }}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <Search className="h-4 w-4 shrink-0 text-[#C1121F]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#1B4332]">
                {selectedWing === "All Wings" ? "All Science Wings" : selectedWing}
              </p>
              <p className="truncate text-[11px] text-[#5C635E] tabular-nums">
                {selectedDate} • {selectedBudget}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#F7F3EB] px-2.5 py-1 text-[11px] font-semibold text-[#1B4332]">
            {mobileFilterOpen ? "Done" : "Filter"}
          </span>
        </button>

        <AnimatePresence>
          {mobileFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 space-y-3 rounded-2xl border border-[#EFE6DD] bg-white p-3.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5C635E]">
                    Filter Drops
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    aria-label="Close mobile filters"
                    className="rounded-full p-1 text-[#5C635E] hover:bg-[#F7F3EB]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#1B4332]">
                    Department / Wing
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {WINGS.map((wing) => (
                      <button
                        key={wing}
                        type="button"
                        onClick={() => onSelectWing(wing)}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          selectedWing === wing
                            ? "bg-[#1B4332] text-white"
                            : "bg-[#F7F3EB] text-[#1E2420]"
                        }`}
                      >
                        {wing}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#1B4332]">
                    Event Window
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {DATE_OPTIONS.map((date) => (
                      <button
                        key={date}
                        type="button"
                        onClick={() => onSelectDate(date)}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          selectedDate === date
                            ? "bg-[#1B4332] text-white"
                            : "bg-[#F7F3EB] text-[#1E2420]"
                        }`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#1B4332]">
                    Gift Budget
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {BUDGET_OPTIONS.map((budget) => (
                      <button
                        key={budget}
                        type="button"
                        onClick={() => onSelectBudget(budget)}
                        className={`rounded-full px-3 py-1 text-xs font-medium tabular-nums ${
                          selectedBudget === budget
                            ? "bg-[#C1121F] text-white"
                            : "bg-[#F7F3EB] text-[#1E2420]"
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
