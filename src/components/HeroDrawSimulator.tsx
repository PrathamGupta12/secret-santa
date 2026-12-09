"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  Calendar,
  Gift,
  MapPin,
  RotateCw,
  Sparkles,
  TreePine,
  Wand2,
} from "lucide-react";
import { SCIENCE_CODENAMES, type ScienceCodename } from "@/data/eventData";

interface HeroDrawSimulatorProps {
  onOpenRegistration: () => void;
  onExploreGifts: () => void;
  registeredCodename?: string;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const GALA_TARGET_MS = new Date("2026-12-18T14:30:00+05:30").getTime();

function computeCountdown(): CountdownState {
  const diff = Math.max(0, GALA_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/** Delicate string of warm Christmas fairy lights along the top of the Hero card */
function FairyLightsBanner() {
  const bulbs = [
    { x: 40, y: 18, color: "#C1121F" },
    { x: 110, y: 24, color: "#C59B27" },
    { x: 180, y: 17, color: "#1B4332" },
    { x: 250, y: 25, color: "#C1121F" },
    { x: 320, y: 18, color: "#0284C7" },
    { x: 390, y: 24, color: "#C59B27" },
    { x: 460, y: 17, color: "#C1121F" },
    { x: 530, y: 25, color: "#1B4332" },
    { x: 600, y: 18, color: "#C59B27" },
    { x: 670, y: 24, color: "#C1121F" },
    { x: 740, y: 17, color: "#0284C7" },
    { x: 810, y: 25, color: "#C59B27" },
    { x: 880, y: 18, color: "#C1121F" },
    { x: 950, y: 24, color: "#1B4332" },
    { x: 1020, y: 17, color: "#C59B27" },
    { x: 1090, y: 24, color: "#C1121F" },
    { x: 1160, y: 18, color: "#1B4332" },
  ];

  return (
    <svg
      viewBox="0 0 1200 36"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 right-0 top-0 h-8 w-full opacity-90"
      aria-hidden="true"
    >
      <path
        d="M0 8 Q 75 28, 150 10 T 300 12 T 450 10 T 600 12 T 750 10 T 900 12 T 1050 10 T 1200 12"
        stroke="#1B4332"
        strokeWidth="1.6"
        strokeOpacity="0.35"
        fill="none"
      />
      {bulbs.map((bulb, i) => (
        <g key={i}>
          <circle cx={bulb.x} cy={bulb.y} r="8" fill={bulb.color} opacity="0.14" />
          <rect
            x={bulb.x - 2}
            y={bulb.y - 7}
            width="4"
            height="3"
            rx="1"
            fill="#1B4332"
            opacity="0.65"
          />
          <ellipse
            cx={bulb.x}
            cy={bulb.y}
            rx="3.4"
            ry="4.8"
            fill={bulb.color}
            opacity="0.92"
          />
        </g>
      ))}
    </svg>
  );
}

/** Crisp custom Santa Hat + Holly SVG badge */
function SantaHatMark() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-10 w-10 shrink-0"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#FDF2F2" stroke="#EFE6DD" strokeWidth="1.5" />
      {/* Hat Cone */}
      <path
        d="M12 30 C13 18 22 10 34 14 C36 15 37 19 35 22 L30 28 Z"
        fill="#C1121F"
      />
      {/* Fluffy Trim */}
      <rect x="10" y="28" width="24" height="7" rx="3.5" fill="#FFFFFF" stroke="#EFE6DD" strokeWidth="1.5" />
      {/* Pom-pom */}
      <circle cx="36" cy="18" r="4" fill="#FFFFFF" stroke="#EFE6DD" strokeWidth="1.5" />
      {/* Holly Leaf & Berry Accent */}
      <circle cx="15" cy="29" r="2" fill="#C1121F" />
      <circle cx="18" cy="31" r="1.8" fill="#1B4332" />
    </svg>
  );
}

export function HeroDrawSimulator({
  onOpenRegistration,
  onExploreGifts,
  registeredCodename,
}: HeroDrawSimulatorProps) {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [drawIndex, setDrawIndex] = useState(0);
  const [hasDrawnOnce, setHasDrawnOnce] = useState(false);

  useEffect(() => {
    const initial = window.setTimeout(() => {
      setCountdown(computeCountdown());
    }, 0);
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, []);

  const currentMatch: ScienceCodename = SCIENCE_CODENAMES[drawIndex];

  const triggerDemoDraw = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    let ticks = 0;
    const totalTicks = 12;
    const interval = window.setInterval(() => {
      ticks += 1;
      setDrawIndex((prev) => (prev + 1) % SCIENCE_CODENAMES.length);

      if (ticks >= totalTicks) {
        window.clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * SCIENCE_CODENAMES.length);
        setDrawIndex(finalIndex);
        setIsSpinning(false);
        setHasDrawnOnce(true);

        try {
          confetti({
            particleCount: 70,
            spread: 70,
            origin: { y: 0.55 },
            colors: ["#C1121F", "#1B4332", "#C59B27", "#FFFFFF"],
          });
        } catch {
          // Safe no-op in headless/reduced-motion environments
        }
      }
    }, 85);
  };

  const badgeTone = {
    crimson: "bg-[#C1121F]/10 text-[#C1121F] border-[#C1121F]/20",
    evergreen: "bg-[#1B4332]/10 text-[#1B4332] border-[#1B4332]/20",
    gold: "bg-[#C59B27]/15 text-[#85630D] border-[#C59B27]/30",
    frost: "bg-[#E0F2FE] text-[#0284C7] border-[#0284C7]/25",
  }[currentMatch.badgeColor];

  return (
    <section
      id="top"
      className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8 lg:pt-8"
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-[#EFE6DD] px-6 pb-7 pt-11 sm:px-8 sm:pb-9 sm:pt-12 lg:px-10 lg:pb-10 lg:pt-12"
        style={{
          background:
            "linear-gradient(135deg, #FFF7F5 0%, #F7F3EB 55%, #EFF7F2 100%)",
        }}
      >
        <FairyLightsBanner />

        {/* Subtle Decorative Pine & Warm Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#C1121F]/8 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-[#1B4332]/8 blur-2xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Warm Christmas Headline + Countdown + Dual CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#EFE6DD] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] shadow-2xs">
              <TreePine className="h-3.5 w-3.5 text-[#1B4332]" />
              <span>Eulim Christmas &amp; Secret Santa</span>
              <span className="text-[#D4A373]">•</span>
              <span className="text-[#C1121F]">CHRIST Delhi NCR</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1B4332] sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              Secret Santa &amp; Holiday Gala{" "}
              <span className="text-[#C1121F]">2026</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5C635E] sm:text-base">
              Celebrate Christmas with students and faculty of the{" "}
              <strong className="font-semibold text-[#1E2420]">
                School of Sciences, CHRIST Delhi NCR
              </strong>
              . Pick a simple ₹200–₹500 gift, pull a fun Santa codename, and join
              us for cocoa, carols, and the big reveal!
            </p>

            {/* Campus Quick Meta */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#5C635E]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#C1121F]" />
                Reveal Party: Dec 18, 2026 • 2:30 PM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#1B4332]" />
                Block A Atrium &amp; Main Auditorium
              </span>
            </div>

            {/* Live Tabular Countdown */}
            <div className="mt-6">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#5C635E]">
                Days Until Christmas Reveal
              </p>
              <div className="grid max-w-md grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  {
                    label: "Days",
                    value: countdown
                      ? String(countdown.days).padStart(2, "0")
                      : "--",
                  },
                  {
                    label: "Hours",
                    value: countdown
                      ? String(countdown.hours).padStart(2, "0")
                      : "--",
                  },
                  {
                    label: "Mins",
                    value: countdown
                      ? String(countdown.minutes).padStart(2, "0")
                      : "--",
                  },
                  {
                    label: "Secs",
                    value: countdown
                      ? String(countdown.seconds).padStart(2, "0")
                      : "--",
                  },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-[#EFE6DD] bg-white px-3 py-2.5 text-center shadow-2xs"
                  >
                    <div className="font-display text-xl font-bold text-[#C1121F] tabular-nums sm:text-2xl">
                      {unit.value}
                    </div>
                    <div className="text-[11px] font-medium text-[#5C635E]">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9B0E18] active:translate-y-0"
              >
                <Gift className="h-4 w-4" />
                <span>
                  {registeredCodename
                    ? `My Pass (${registeredCodename})`
                    : "Join Secret Santa"}
                </span>
              </button>

              <button
                type="button"
                onClick={triggerDemoDraw}
                disabled={isSpinning}
                className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/25 bg-white px-6 py-3 text-sm font-semibold text-[#1B4332] transition-all hover:border-[#1B4332] hover:bg-[#FFFDF9] disabled:opacity-60"
              >
                <Wand2 className="h-4 w-4 text-[#C59B27]" />
                <span>{isSpinning ? "Picking..." : "Try Fun Draw"}</span>
              </button>
            </div>
          </div>

          {/* Right: Santa's Mystery Draw Card */}
          <div className="lg:col-span-5">
            <motion.div
              animate={
                isSpinning
                  ? {
                      rotateY: [0, 12, -12, 8, -8, 0],
                      scale: [1, 1.02, 0.98, 1.02, 1],
                    }
                  : { rotateY: 0, scale: 1 }
              }
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="relative rounded-2xl border border-[#EFE6DD] bg-white p-6"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              {/* Festive top corner accent strip */}
              <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <SantaHatMark />
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#1B4332]">
                      Santa&apos;s Mystery Draw
                    </h2>
                    <p className="text-[11px] text-[#5C635E]">
                      See what a sample match looks like
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C1121F]/10 px-2.5 py-1 text-[11px] font-semibold text-[#C1121F]">
                  <Sparkles className="h-3 w-3" />
                  {hasDrawnOnce ? "Matched!" : "Demo"}
                </span>
              </div>

              {/* Capsule Display */}
              <div className="my-5 rounded-xl border border-[#EFE6DD] bg-[#FFFDF9] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C635E]">
                    Secret Codename
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeTone}`}
                  >
                    {currentMatch.wing}
                  </span>
                </div>

                <motion.div
                  key={currentMatch.codename}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1B4332]"
                >
                  {currentMatch.codename}
                </motion.div>

                <p className="mt-2 text-xs leading-relaxed text-[#5C635E]">
                  <strong className="font-semibold text-[#1E2420]">
                    Hint:
                  </strong>{" "}
                  &ldquo;{currentMatch.clue}&rdquo;
                </p>

                <div className="mt-3.5 flex items-center justify-between rounded-lg bg-[#F7F3EB] px-3 py-2 text-xs">
                  <span className="text-[#5C635E]">Gift Idea:</span>
                  <button
                    type="button"
                    onClick={onExploreGifts}
                    className="font-semibold text-[#C1121F] hover:underline"
                  >
                    {currentMatch.suggestedGift} →
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={triggerDemoDraw}
                disabled={isSpinning}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143326] disabled:opacity-60"
              >
                <RotateCw
                  className={`h-4 w-4 ${isSpinning ? "animate-spin" : ""}`}
                />
                <span>
                  {isSpinning
                    ? "Shuffling Santa Hats..."
                    : "Pull a Santa Codename"}
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
