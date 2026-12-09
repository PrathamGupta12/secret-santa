"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Gift, MessageCircleHeart, RotateCw, Sparkles, Wand2 } from "lucide-react";
import { SAMPLE_MATCHES, type SecretSantaRegistration } from "@/data/eventData";

interface HeroDrawSimulatorProps {
  registration: SecretSantaRegistration | null;
  onOpenRegistration: () => void;
  onJumpToChat: () => void;
}

/** Crisp red-and-white Christmas fairy lights SVG along the hero top edge */
function RedWhiteFairyLights() {
  const bulbs = [
    { x: 45, y: 18, color: "#C1121F" },
    { x: 120, y: 24, color: "#FFFFFF" },
    { x: 195, y: 17, color: "#C59B27" },
    { x: 270, y: 24, color: "#C1121F" },
    { x: 345, y: 18, color: "#FFFFFF" },
    { x: 420, y: 24, color: "#C1121F" },
    { x: 495, y: 17, color: "#C59B27" },
    { x: 570, y: 24, color: "#FFFFFF" },
    { x: 645, y: 18, color: "#C1121F" },
    { x: 720, y: 24, color: "#FFFFFF" },
    { x: 795, y: 17, color: "#C59B27" },
    { x: 870, y: 24, color: "#C1121F" },
    { x: 945, y: 18, color: "#FFFFFF" },
    { x: 1020, y: 24, color: "#C1121F" },
    { x: 1095, y: 17, color: "#C59B27" },
    { x: 1160, y: 23, color: "#FFFFFF" },
  ];

  return (
    <svg
      viewBox="0 0 1200 38"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 right-0 top-0 h-9 w-full"
      aria-hidden="true"
    >
      <path
        d="M0 8 Q 75 28, 150 10 T 300 12 T 450 10 T 600 12 T 750 10 T 900 12 T 1050 10 T 1200 12"
        stroke="#C1121F"
        strokeWidth="1.5"
        strokeOpacity="0.32"
        fill="none"
      />
      {bulbs.map((bulb, idx) => (
        <g key={idx}>
          <circle cx={bulb.x} cy={bulb.y} r="9" fill={bulb.color} opacity="0.16" />
          <rect
            x={bulb.x - 2}
            y={bulb.y - 7}
            width="4"
            height="3"
            rx="1"
            fill="#9B0E18"
            opacity="0.7"
          />
          <ellipse
            cx={bulb.x}
            cy={bulb.y}
            rx="3.6"
            ry="5"
            fill={bulb.color}
            stroke="#C1121F"
            strokeOpacity={bulb.color === "#FFFFFF" ? "0.4" : "0"}
          />
        </g>
      ))}
    </svg>
  );
}

/** Custom Santa Hat & Gift Badge */
function SantaHeroBadge() {
  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className="h-12 w-12 shrink-0"
      aria-hidden="true"
    >
      <circle cx="26" cy="26" r="24" fill="#FFF0F1" stroke="#F2DCDC" strokeWidth="1.5" />
      <path
        d="M13 32 C14 19 24 11 37 15 C39 16 40 20 38 23 L32 30 Z"
        fill="#C1121F"
      />
      <rect
        x="11"
        y="30"
        width="26"
        height="7.5"
        rx="3.75"
        fill="#FFFFFF"
        stroke="#F2DCDC"
        strokeWidth="1.5"
      />
      <circle cx="39" cy="19" r="4.2" fill="#FFFFFF" stroke="#F2DCDC" strokeWidth="1.5" />
      <circle cx="17" cy="31" r="2.1" fill="#C1121F" />
    </svg>
  );
}

export function HeroDrawSimulator({
  registration,
  onOpenRegistration,
  onJumpToChat,
}: HeroDrawSimulatorProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [hasSpun, setHasSpun] = useState(false);

  const displayedMatch = registration
    ? registration.assignedGiftee
    : SAMPLE_MATCHES[sampleIndex];

  const triggerSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    let ticks = 0;
    const interval = window.setInterval(() => {
      ticks += 1;
      setSampleIndex((prev) => (prev + 1) % SAMPLE_MATCHES.length);
      if (ticks >= 10) {
        window.clearInterval(interval);
        setSampleIndex(Math.floor(Math.random() * SAMPLE_MATCHES.length));
        setIsSpinning(false);
        setHasSpun(true);

        try {
          confetti({
            particleCount: 70,
            spread: 68,
            origin: { y: 0.52 },
            colors: ["#C1121F", "#FFFFFF", "#D62828", "#C59B27"],
          });
        } catch {
          // Safe no-op
        }
      }
    }, 85);
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-8 pt-6 sm:px-6 lg:px-8 lg:pt-8"
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-[#F2DCDC] px-6 pb-8 pt-12 sm:px-9 sm:pb-10 sm:pt-13 lg:px-11"
        style={{
          background:
            "linear-gradient(135deg, #FFFFFF 0%, #FFF6F6 52%, #FFEBEB 100%)",
          boxShadow: "var(--shadow-elevated)",
        }}
      >
        <RedWhiteFairyLights />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean Santa Copy + Direct Actions */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F2DCDC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#C1121F]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Eulim Science Club • Secret Santa Exchange</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#221D1E] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
              Unwrap the Joy of{" "}
              <span className="text-[#C1121F]">Secret Santa</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#665B5D] sm:text-base">
              Join the exchange, draw your mystery match, and chat anonymously
              with both{" "}
              <strong className="font-semibold text-[#221D1E]">
                your Secret Santa
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#221D1E]">
                the person you&apos;re gifting
              </strong>{" "}
              — simple, warm, and full of Christmas cheer.
            </p>

            {/* Focused Core CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={registration ? onJumpToChat : onOpenRegistration}
                className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9B0E18] active:translate-y-0"
              >
                {registration ? (
                  <>
                    <MessageCircleHeart className="h-4 w-4" />
                    <span>Open My Santa Chats</span>
                  </>
                ) : (
                  <>
                    <Gift className="h-4 w-4" />
                    <span>Join Secret Santa</span>
                  </>
                )}
              </button>

              {!registration && (
                <button
                  type="button"
                  onClick={triggerSpin}
                  disabled={isSpinning}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F2DCDC] bg-white px-6 py-3 text-sm font-semibold text-[#C1121F] transition-all hover:border-[#C1121F]/40 hover:bg-[#FFF7F7] disabled:opacity-60"
                >
                  <Wand2 className="h-4 w-4" />
                  <span>{isSpinning ? "Drawing..." : "Try Sample Draw"}</span>
                </button>
              )}

              {registration && (
                <button
                  type="button"
                  onClick={onOpenRegistration}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F2DCDC] bg-white px-5 py-3 text-sm font-semibold text-[#221D1E] transition-all hover:border-[#C1121F]/40 hover:text-[#C1121F]"
                >
                  <span>View My Pass ({registration.myCodename})</span>
                </button>
              )}
            </div>
          </div>

          {/* Right: Crisp White & Red Secret Santa Match Card */}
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
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="overflow-hidden rounded-2xl border border-[#F2DCDC] bg-white"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              {/* Festive Red Top Strip */}
              <div className="bg-[#C1121F] px-5 py-3 text-white">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span>
                    {registration ? "Your Assigned Match" : "Santa Draw Capsule"}
                  </span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px]">
                    {registration ? "Matched" : hasSpun ? "Sample" : "Preview"}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-3">
                  <SantaHeroBadge />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#665B5D]">
                      {registration
                        ? "You Are Secret Santa For"
                        : "Sample Giftee Codename"}
                    </p>
                    <motion.h2
                      key={displayedMatch.codename}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-2xl font-extrabold text-[#C1121F]"
                    >
                      {displayedMatch.codename}
                    </motion.h2>
                  </div>
                </div>

                {/* Clue Tags */}
                <div className="mt-4 rounded-xl border border-[#F2DCDC] bg-[#FFF9F9] p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#665B5D]">
                    Their Clues
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {displayedMatch.clues.map((clue) => (
                      <span
                        key={clue}
                        className="rounded-full border border-[#F2DCDC] bg-white px-2.5 py-1 text-xs font-semibold text-[#C1121F]"
                      >
                        #{clue}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#665B5D]">
                    &ldquo;{displayedMatch.vibeNote}&rdquo;
                  </p>
                </div>

                {registration ? (
                  <button
                    type="button"
                    onClick={onJumpToChat}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                  >
                    <MessageCircleHeart className="h-4 w-4" />
                    <span>Message {displayedMatch.codename}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={triggerSpin}
                    disabled={isSpinning}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#221D1E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C1121F] disabled:opacity-60"
                  >
                    <RotateCw
                      className={`h-4 w-4 ${isSpinning ? "animate-spin" : ""}`}
                    />
                    <span>
                      {isSpinning ? "Shuffling..." : "Spin Sample Match"}
                    </span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
