"use client";

import React from "react";
import { EyeOff, Gift, MessageCircleHeart, ShieldCheck, Sparkles } from "lucide-react";
import { SANTA_RULES } from "@/data/eventData";
import type { EntryMode } from "./RegistrationModal";

interface DecorativeRulesProps {
  isAuthenticated: boolean;
  hasDrawn: boolean;
  onOpenEntry: (mode: EntryMode) => void;
}

const RULE_ICONS = {
  EyeOff,
  Sparkles,
  Gift,
  MessageCircleHeart,
} as const;

/** Decorative Christmas ribbon bow & gold seal SVG */
function FestiveRibbonSeal() {
  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      className="mx-auto h-14 w-28"
      aria-hidden="true"
    >
      {/* Evergreen Holly Leaves Behind Bow */}
      <path
        d="M44 22 C33 10, 22 14, 24 22 C31 25, 39 24, 44 22 Z"
        fill="#166534"
        stroke="#14532d"
        strokeWidth="1"
      />
      <path
        d="M76 22 C87 10, 98 14, 96 22 C89 25, 81 24, 76 22 Z"
        fill="#14532d"
        stroke="#14532d"
        strokeWidth="1"
      />
      {/* Ribbon Tails */}
      <path d="M52 28 L34 50 L44 48 L56 32 Z" fill="#9B0E18" />
      <path d="M68 28 L86 50 L76 48 L64 32 Z" fill="#9B0E18" />
      {/* Bow Loops */}
      <path
        d="M58 26 C38 8, 22 22, 34 32 C42 38, 54 30, 58 26 Z"
        fill="#C1121F"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <path
        d="M62 26 C82 8, 98 22, 86 32 C78 38, 66 30, 62 26 Z"
        fill="#C1121F"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      {/* Gold Seal Center */}
      <circle cx="60" cy="26" r="10" fill="#C59B27" stroke="#FFFFFF" strokeWidth="2" />
      <text
        x="60"
        y="30"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="bold"
      >
        ★
      </text>
    </svg>
  );
}

/** Delicate SVG holly leaves, pine sprigs, and red berry corner accent */
function CornerHolly({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={`pointer-events-none h-16 w-16 opacity-90 sm:h-20 sm:w-20 ${
        flip ? "-scale-x-100" : ""
      }`}
      aria-hidden="true"
    >
      {/* Delicate Pine Needles Fanning from Corner */}
      <g stroke="#14532d" strokeWidth="1.35" strokeLinecap="round" strokeOpacity="0.6">
        <path d="M10 10 L36 16" />
        <path d="M10 10 L32 23" />
        <path d="M10 10 L16 36" />
        <path d="M10 10 L23 32" />
        <path d="M14 12 L42 10" stroke="#166534" strokeOpacity="0.45" />
        <path d="M12 14 L10 42" stroke="#166534" strokeOpacity="0.45" />
      </g>

      {/* Upper Holly Leaf */}
      <path
        d="M17 15 C24 9, 34 11, 41 15 C37 19, 38 23, 33 25 C28 24, 24 27, 21 22 C18 20, 17 17, 17 15 Z"
        fill="#166534"
        fillOpacity="0.82"
        stroke="#14532d"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M19 16 L36 17" stroke="#ECFDF5" strokeWidth="1" strokeOpacity="0.7" />

      {/* Lower Holly Leaf */}
      <path
        d="M15 18 C10 25, 11 35, 16 42 C20 38, 24 39, 25 34 C24 29, 27 25, 22 22 C20 19, 17 18, 15 18 Z"
        fill="#14532d"
        fillOpacity="0.82"
        stroke="#14532d"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M16 20 L17 37" stroke="#ECFDF5" strokeWidth="1" strokeOpacity="0.7" />

      {/* Red Holly Berry Trio + Tiny Gold Spark */}
      <circle cx="17" cy="18" r="3.4" fill="#C1121F" />
      <circle cx="22.5" cy="21" r="2.9" fill="#D62828" />
      <circle cx="18.5" cy="24" r="2.7" fill="#9B0E18" />
      <circle cx="16.2" cy="17" r="0.9" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="27" cy="26" r="1.4" fill="#C59B27" fillOpacity="0.85" />
    </svg>
  );
}

/** Subtle horizontal pine-branch divider with red holly berries */
function PineBranchDivider() {
  return (
    <svg
      viewBox="0 0 132 24"
      fill="none"
      className="h-6 w-32 shrink-0"
      aria-hidden="true"
    >
      {/* Left Pine Branch */}
      <path d="M62 12 L10 12" stroke="#14532d" strokeWidth="1.5" strokeLinecap="round" />
      <g stroke="#166534" strokeWidth="1.25" strokeLinecap="round">
        <path d="M52 12 L45 5 M52 12 L45 19" />
        <path d="M40 12 L33 4.5 M40 12 L33 19.5" />
        <path d="M28 12 L21 5.5 M28 12 L21 18.5" />
        <path d="M17 12 L10 7.5 M17 12 L10 16.5" />
      </g>

      {/* Right Pine Branch */}
      <path d="M70 12 L122 12" stroke="#14532d" strokeWidth="1.5" strokeLinecap="round" />
      <g stroke="#166534" strokeWidth="1.25" strokeLinecap="round">
        <path d="M80 12 L87 5 M80 12 L87 19" />
        <path d="M92 12 L99 4.5 M92 12 L99 19.5" />
        <path d="M104 12 L111 5.5 M104 12 L111 18.5" />
        <path d="M115 12 L122 7.5 M115 12 L122 16.5" />
      </g>

      {/* Center Red Holly Berries */}
      <circle cx="66" cy="9.2" r="2.8" fill="#C1121F" />
      <circle cx="62.8" cy="14" r="2.6" fill="#D62828" />
      <circle cx="69.2" cy="14" r="2.6" fill="#9B0E18" />
      <circle cx="65.2" cy="8.4" r="0.8" fill="#FFFFFF" fillOpacity="0.75" />
    </svg>
  );
}

export function DecorativeRules({
  isAuthenticated,
  hasDrawn,
  onOpenEntry,
}: DecorativeRulesProps) {
  return (
    <section
      id="santa-rules"
      className="scroll-mt-24 border-t border-[#F2DCDC] bg-[#FFF8F8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Candy-Cane Bordered Decorative Rules Scroll */}
        <div
          className="candy-cane-strip rounded-3xl p-[5px]"
          style={{ boxShadow: "var(--shadow-modal)" }}
        >
          <div className="relative overflow-hidden rounded-[20px] border border-[#F2DCDC] bg-white px-6 py-8 sm:px-10 sm:py-10">
            {/* Corner Ornaments */}
            <div className="absolute left-2.5 top-2.5">
              <CornerHolly />
            </div>
            <div className="absolute right-2.5 top-2.5">
              <CornerHolly flip />
            </div>

            {/* Decorative Header */}
            <div className="relative mx-auto max-w-xl text-center">
              <FestiveRibbonSeal />
              <span className="mt-2 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-800">
                Santa&apos;s Official Scroll
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#221D1E] sm:text-3xl">
                The 4 Golden Rules of Secret Santa
              </h2>
              <p className="mt-2 text-sm text-[#665B5D]">
                Keep the mystery alive, keep the chats cheerful, and spread
                warm Christmas magic across campus.
              </p>
            </div>

            {/* Decorative Pine-Branch Divider */}
            <div className="my-7 flex items-center justify-center gap-3">
              <span className="h-px flex-1 border-t border-dashed border-emerald-200" />
              <PineBranchDivider />
              <span className="h-px flex-1 border-t border-dashed border-emerald-200" />
            </div>

            {/* 4 Rule Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SANTA_RULES.map((rule, index) => {
                const Icon = RULE_ICONS[rule.iconName];
                const isEvergreen = index % 2 === 1;
                return (
                  <div
                    key={rule.number}
                    className={`group relative flex items-start gap-4 rounded-2xl border p-5 transition-all ${
                      isEvergreen
                        ? "border-emerald-200/80 bg-[#FBFDFC] hover:border-emerald-800/35 hover:bg-emerald-50/40"
                        : "border-[#F2DCDC] bg-[#FFFDFD] hover:border-red-700/35 hover:bg-[#FFF6F6]"
                    }`}
                  >
                    {/* Wax-Seal Style Number + Icon */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs transition-transform group-hover:scale-105 ${
                          isEvergreen ? "bg-emerald-800" : "bg-red-700"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`font-display text-[11px] font-extrabold tabular-nums ${
                          isEvergreen ? "text-emerald-800" : "text-red-700"
                        }`}
                      >
                        {rule.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-base font-bold text-[#221D1E]">
                        {rule.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#665B5D]">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Festive Scroll Footer CTA */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
              <p className="text-xs font-medium text-[#665B5D]">
                {isAuthenticated && hasDrawn
                  ? "Your match is locked! Open your Official Pass or head back to Santa Chat."
                  : "Ready to verify your registration number and draw your Secret Santee?"}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => onOpenEntry(hasDrawn ? "login" : "register")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9B0E18]"
                  >
                    <Gift className="h-4 w-4" />
                    <span>
                      {hasDrawn
                        ? "View My Official Pass"
                        : "Start My Mystery Draw"}
                    </span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenEntry("register")}
                      className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9B0E18]"
                    >
                      <Gift className="h-4 w-4" />
                      <span>First-Time Draw</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEntry("login")}
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-6 py-3 text-sm font-semibold text-emerald-800 transition-all hover:bg-emerald-50"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Returning Login</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
