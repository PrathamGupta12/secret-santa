"use client";

import React from "react";
import { EyeOff, Gift, MessageCircleHeart, Sparkles } from "lucide-react";
import { SANTA_RULES } from "@/data/eventData";

interface DecorativeRulesProps {
  onOpenRegistration: () => void;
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

/** Subtle corner snowflake & holly filigree */
function CornerHolly({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none h-14 w-14 opacity-85 ${
        flip ? "-scale-x-100" : ""
      }`}
      aria-hidden="true"
    >
      <path
        d="M12 12 C22 10, 30 18, 26 28 C16 30, 10 22, 12 12 Z"
        fill="#FFF0F1"
        stroke="#C1121F"
        strokeWidth="1.4"
      />
      <path
        d="M26 10 C36 12, 40 22, 32 30 C24 26, 22 16, 26 10 Z"
        fill="#FFF0F1"
        stroke="#C1121F"
        strokeWidth="1.4"
      />
      <circle cx="24" cy="24" r="3.5" fill="#C1121F" />
      <circle cx="30" cy="20" r="2.8" fill="#D62828" />
      <circle cx="18" cy="28" r="2.5" fill="#C59B27" />
    </svg>
  );
}

export function DecorativeRules({ onOpenRegistration }: DecorativeRulesProps) {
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
            <div className="absolute left-3 top-3">
              <CornerHolly />
            </div>
            <div className="absolute right-3 top-3">
              <CornerHolly flip />
            </div>

            {/* Decorative Header */}
            <div className="relative mx-auto max-w-xl text-center">
              <FestiveRibbonSeal />
              <span className="mt-2 inline-block rounded-full border border-[#F2DCDC] bg-[#FFF0F1] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#C1121F]">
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

            {/* Decorative Dashed Divider */}
            <div className="my-7 flex items-center justify-center gap-3">
              <span className="h-px flex-1 border-t border-dashed border-[#E6C5C7]" />
              <span className="text-xs font-bold text-[#C1121F]">❄ ❄ ❄</span>
              <span className="h-px flex-1 border-t border-dashed border-[#E6C5C7]" />
            </div>

            {/* 4 Rule Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SANTA_RULES.map((rule) => {
                const Icon = RULE_ICONS[rule.iconName];
                return (
                  <div
                    key={rule.number}
                    className="group relative flex items-start gap-4 rounded-2xl border border-[#F2DCDC] bg-[#FFFDFD] p-5 transition-all hover:border-[#C1121F]/40 hover:bg-[#FFF6F6]"
                  >
                    {/* Wax-Seal Style Number + Icon */}
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C1121F] text-white shadow-xs transition-transform group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-[11px] font-extrabold text-[#C1121F] tabular-nums">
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
                Ready to pull a codename and start chatting anonymously?
              </p>
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9B0E18]"
              >
                <Gift className="h-4 w-4" />
                <span>Join Secret Santa Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
