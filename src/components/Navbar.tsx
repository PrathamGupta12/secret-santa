"use client";

import React from "react";
import { MessageCircleHeart, ScrollText, Snowflake, Sparkles, Ticket } from "lucide-react";
import { EulimLogo } from "./EulimLogo";
import type { EntryMode } from "./RegistrationModal";

interface NavbarProps {
  onOpenEntry: (mode: EntryMode) => void;
  isRegistered: boolean;
  participantCode?: string;
  snowEnabled: boolean;
  onToggleSnow: () => void;
  onJumpTo: (id: string) => void;
}

export function Navbar({
  onOpenEntry,
  isRegistered,
  participantCode,
  snowEnabled,
  onToggleSnow,
  onJumpTo,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#F2DCDC] bg-white/95 backdrop-blur-md">
      {/* Crisp Candy-Cane Top Ribbon */}
      <div aria-hidden="true" className="candy-cane-strip h-1.5 w-full" />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F]"
          aria-label="Eulim Secret Santa Home"
        >
          <span className="hidden sm:inline-flex">
            <EulimLogo />
          </span>
          <span className="inline-flex sm:hidden">
            <EulimLogo compact />
          </span>
        </a>

        {/* Center: Clean Airbnb-style Pill Navigation (No wings/dates/money!) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center rounded-full border border-[#F2DCDC] bg-white p-1 md:flex"
          style={{ boxShadow: "var(--shadow-pill)" }}
        >
          <button
            type="button"
            onClick={() => onJumpTo("top")}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold text-[#221D1E] transition-colors hover:bg-[#FFF0F1] hover:text-[#C1121F]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C1121F]" />
            <span>Draw</span>
          </button>

          <span className="h-4 w-px bg-[#F2DCDC]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => onJumpTo("santa-hub")}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold text-[#221D1E] transition-colors hover:bg-[#FFF0F1] hover:text-[#C1121F]"
          >
            <MessageCircleHeart className="h-3.5 w-3.5 text-[#C1121F]" />
            <span>Santa Chat</span>
          </button>

          <span className="h-4 w-px bg-[#F2DCDC]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => onJumpTo("santa-rules")}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold text-[#221D1E] transition-colors hover:bg-emerald-50 hover:text-emerald-800"
          >
            <ScrollText className="h-3.5 w-3.5 text-emerald-700" />
            <span>Rules</span>
          </button>
        </nav>

        {/* Right: Snowfall Toggle & Join / Pass Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
            title={snowEnabled ? "Turn Snowfall Off" : "Turn Snowfall On"}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
              snowEnabled
                ? "border-[#C1121F]/30 bg-[#FFF0F1] text-[#C1121F]"
                : "border-[#F2DCDC] bg-white text-[#665B5D] hover:bg-[#FFF7F7]"
            }`}
          >
            <Snowflake className="h-4 w-4" />
            <span className="hidden sm:inline">
              {snowEnabled ? "Snow On" : "Snow Off"}
            </span>
          </button>

          {isRegistered ? (
            <button
              type="button"
              onClick={() => onOpenEntry("login")}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 transition-all hover:bg-emerald-100 sm:px-5 sm:text-[13px]"
            >
              <Ticket className="h-4 w-4" />
              <span className="tabular-nums">{participantCode}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenEntry("login")}
                className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-all hover:bg-emerald-100 sm:px-4 sm:text-[13px]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenEntry("register")}
                className="inline-flex items-center rounded-full bg-[#C1121F] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#9B0E18] sm:px-4 sm:text-[13px]"
              >
                <span className="sm:hidden">Draw</span>
                <span className="hidden sm:inline">First-Time Draw</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Pill Quick-Jump Row */}
      <div className="flex items-center justify-center gap-2 border-t border-[#F2DCDC]/70 bg-[#FFFDFD] px-4 py-2 md:hidden">
        <button
          type="button"
          onClick={() => onJumpTo("top")}
          className="rounded-full px-3 py-1 text-xs font-semibold text-[#221D1E] hover:bg-[#FFF0F1] hover:text-[#C1121F]"
        >
          Draw
        </button>
        <button
          type="button"
          onClick={() => onJumpTo("santa-hub")}
          className="rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-semibold text-[#C1121F]"
        >
          Santa Chat
        </button>
        <button
          type="button"
          onClick={() => onJumpTo("santa-rules")}
          className="rounded-full px-3 py-1 text-xs font-semibold text-[#221D1E] hover:bg-emerald-50 hover:text-emerald-800"
        >
          Rules
        </button>
      </div>
    </header>
  );
}
