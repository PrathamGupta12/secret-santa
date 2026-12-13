"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Lock,
  MessageCircleHeart,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  SAMPLE_MATCHES,
  type DrawStats,
  type VerifiedSantaSession,
} from "@/data/eventData";
import { ChristmasSpinWheel } from "./ChristmasSpinWheel";
import { DrawProgressBadge } from "./DrawProgressBadge";

interface HeroDrawSimulatorProps {
  session: VerifiedSantaSession | null;
  drawStats: DrawStats;
  onOpenVerification: () => void;
  onJumpToChat: () => void;
}

/** Crisp red-and-white Christmas fairy lights woven over an evergreen pine garland */
function RedWhiteFairyLights() {
  const garlandPath =
    "M0 8 Q 75 24, 150 9 Q 225 24, 300 9 Q 375 24, 450 9 Q 525 24, 600 9 Q 675 24, 750 9 Q 825 24, 900 9 Q 975 24, 1050 9 Q 1125 24, 1200 9";
  const wirePath =
    "M0 10 Q 75 28, 150 11 Q 225 28, 300 11 Q 375 28, 450 11 Q 525 28, 600 11 Q 675 28, 750 11 Q 825 28, 900 11 Q 975 28, 1050 11 Q 1125 28, 1200 11";

  // Pine needle clusters positioned along the 8 swags (0..1200)
  const pineSprigs = Array.from({ length: 40 }, (_, i) => {
    const x = 15 + i * 30;
    const segIndex = Math.floor(x / 150);
    const t = (x - segIndex * 150) / 150;
    const y0 = segIndex === 0 ? 8 : 9;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * 24 + t * t * 9;
    return { x, y, tilt: i % 2 === 0 ? 1 : -1 };
  });

  // Holly leaf & red berry accents at the swag crests
  const hollyClusters = [150, 300, 450, 600, 750, 900, 1050];

  const bulbs = [
    { x: 45, y: 24, color: "#C1121F" },
    { x: 120, y: 22, color: "#FFFFFF" },
    { x: 195, y: 24, color: "#166534" },
    { x: 270, y: 22, color: "#C59B27" },
    { x: 345, y: 24, color: "#C1121F" },
    { x: 420, y: 22, color: "#FFFFFF" },
    { x: 495, y: 24, color: "#166534" },
    { x: 570, y: 22, color: "#C1121F" },
    { x: 645, y: 24, color: "#C59B27" },
    { x: 720, y: 22, color: "#FFFFFF" },
    { x: 795, y: 24, color: "#166534" },
    { x: 870, y: 22, color: "#C1121F" },
    { x: 945, y: 24, color: "#FFFFFF" },
    { x: 1020, y: 22, color: "#166534" },
    { x: 1095, y: 24, color: "#C59B27" },
    { x: 1160, y: 23, color: "#C1121F" },
  ];

  return (
    <svg
      viewBox="0 0 1200 42"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 right-0 top-0 h-10 w-full sm:h-11"
      aria-hidden="true"
    >
      {/* Evergreen Pine Garland Vine (behind lights) */}
      <path
        d={garlandPath}
        stroke="#166534"
        strokeWidth="6"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
      <path
        d={garlandPath}
        stroke="#14532d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Stylized Pine Needle Sprigs */}
      {pineSprigs.map((sprig, idx) => (
        <g
          key={idx}
          transform={`translate(${sprig.x}, ${sprig.y.toFixed(1)})`}
          strokeLinecap="round"
        >
          <path
            d={`M0 0 L${-6 * sprig.tilt} -6 M0 0 L${2 * sprig.tilt} -7 M0 0 L${7 * sprig.tilt} 6 M0 0 L${-3 * sprig.tilt} 7`}
            stroke="#166534"
            strokeWidth="1.5"
            strokeOpacity="0.68"
          />
          <path
            d={`M0 0 L${-8 * sprig.tilt} 3 M0 0 L${8 * sprig.tilt} -3`}
            stroke="#14532d"
            strokeWidth="1.25"
            strokeOpacity="0.52"
          />
        </g>
      ))}

      {/* Small Holly Leaves & Red Berries */}
      {hollyClusters.map((cx) => (
        <g key={cx} transform={`translate(${cx}, 9)`}>
          <path
            d="M-1 0 C-7 -4, -12 -1, -10 4 C-5 5, -2 3, -1 0 Z"
            fill="#166534"
            fillOpacity="0.82"
          />
          <path
            d="M1 0 C7 -4, 12 -1, 10 4 C5 5, 2 3, 1 0 Z"
            fill="#14532d"
            fillOpacity="0.82"
          />
          <circle cx="-2.2" cy="1.8" r="2" fill="#C1121F" fillOpacity="0.92" />
          <circle cx="2.2" cy="1.8" r="2" fill="#D62828" fillOpacity="0.92" />
          <circle cx="0" cy="-1.2" r="2.1" fill="#C1121F" fillOpacity="0.95" />
        </g>
      ))}

      {/* Fairy-Light Wire & Bulbs (in front of garland) */}
      <path
        d={wirePath}
        stroke="#C1121F"
        strokeWidth="1.4"
        strokeOpacity="0.34"
        fill="none"
      />
      {bulbs.map((bulb, idx) => (
        <g key={idx}>
          <circle cx={bulb.x} cy={bulb.y} r="8.5" fill={bulb.color} opacity="0.16" />
          <rect
            x={bulb.x - 2}
            y={bulb.y - 7}
            width="4"
            height="3"
            rx="1"
            fill="#9B0E18"
            opacity="0.72"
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
      <path d="M13 28 C10 25, 13 22, 17 26 Z" fill="#166534" />
      <path d="M17 26 C20 22, 23 25, 19 29 Z" fill="#14532d" />
      <circle cx="17" cy="28" r="2" fill="#C1121F" />
    </svg>
  );
}

export function HeroDrawSimulator({
  session,
  drawStats,
  onOpenVerification,
  onJumpToChat,
}: HeroDrawSimulatorProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [sampleIndex, setSampleIndex] = useState(0);
  const [hasSpun, setHasSpun] = useState(false);
  const [revealName, setRevealName] = useState(false);
  const [activeWheelForRegNo, setActiveWheelForRegNo] = useState<string | null>(
    null
  );

  const showReplayWheel = Boolean(
    session && session.hasDrawn && activeWheelForRegNo === session.regNo
  );

  const displayedMatch = session
    ? {
        codename: session.assignedGiftee.codename,
        clues: session.assignedGiftee.clues,
        vibeNote: session.assignedGiftee.bioHint,
      }
    : SAMPLE_MATCHES[sampleIndex];

  const triggerSpin = () => {
    if (session || isSpinning) return;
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
            colors: ["#C1121F", "#FFFFFF", "#166534", "#C59B27"],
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
                onClick={session ? onJumpToChat : onOpenVerification}
                className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9B0E18] active:translate-y-0"
              >
                {session ? (
                  <>
                    <MessageCircleHeart className="h-4 w-4" />
                    <span>Open My Santa Chats</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verify &amp; View My Match</span>
                  </>
                )}
              </button>

              {!session && (
                <button
                  type="button"
                  onClick={triggerSpin}
                  disabled={isSpinning}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/75 px-6 py-3 text-sm font-semibold text-emerald-800 transition-all hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-60"
                >
                  <Wand2 className="h-4 w-4" />
                  <span>{isSpinning ? "Drawing..." : "Try Sample Draw"}</span>
                </button>
              )}

              {session && (
                <button
                  type="button"
                  onClick={onOpenVerification}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/75 px-5 py-3 text-sm font-semibold text-emerald-800 transition-all hover:border-emerald-300 hover:bg-emerald-50"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>
                    {session.hasDrawn
                      ? `My Official Pass (${session.myCodename})`
                      : "Pick My Mystery Card"}
                  </span>
                </button>
              )}
            </div>

            <div className="mt-5 max-w-xs">
              <DrawProgressBadge stats={drawStats} />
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
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                  <span>
                    {session
                      ? showReplayWheel
                        ? "Replay Reveal Wheel"
                        : session.hasDrawn
                          ? "Your Official Match"
                          : "Mystery Card Draw"
                      : "Guest Demo Preview"}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] ${
                      session
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {session ? (
                      <>
                        <Lock className="h-3 w-3 text-emerald-700" />
                        <span>
                          {session.hasDrawn
                            ? "Permanently Locked"
                            : "Ready to Pick"}
                        </span>
                      </>
                    ) : hasSpun ? (
                      "Sample"
                    ) : (
                      "Demo"
                    )}
                  </span>
                </div>
              </div>

              <div className="p-5">
                {session && !session.hasDrawn ? (
                  <div className="flex flex-col items-center py-4 text-center">
                    <div className="flex h-24 w-20 flex-col items-center justify-center rounded-2xl border-2 border-[#C59B27] bg-red-700 text-white shadow-md">
                      <span className="font-display text-3xl font-extrabold text-[#FBF4DC]">
                        ?
                      </span>
                      <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/85">
                        Mystery
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-lg font-extrabold text-[#221D1E]">
                      Your Match Is Waiting!
                    </h2>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#665B5D]">
                      Pick one of 6 face-down holiday cards to flip and reveal
                      your permanently locked Secret Santa match.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenVerification}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Pick Your Mystery Santa Card</span>
                    </button>
                  </div>
                ) : session && showReplayWheel ? (
                  <div>
                    <ChristmasSpinWheel
                      key={`${session.regNo}-replay`}
                      studentRegNo={session.regNo}
                      myCodename={session.myCodename}
                      assignedCodename={session.assignedGiftee.codename}
                      isReplay
                      autoStart
                      onSpinStart={() => setActiveWheelForRegNo(session.regNo)}
                      onSpinComplete={() => setActiveWheelForRegNo(null)}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveWheelForRegNo(null)}
                      className="mt-2.5 w-full text-center text-xs font-semibold text-[#665B5D] hover:text-[#C1121F] hover:underline"
                    >
                      Back to Locked Match Card
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <SantaHeroBadge />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#665B5D]">
                          {session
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
                        {session && (
                          <button
                            type="button"
                            onClick={() => setRevealName((v) => !v)}
                            className="mt-1 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                          >
                            {revealName ? (
                              <>
                                <EyeOff className="h-3 w-3" />
                                <span>
                                  {session.assignedGiftee.name}
                                  {session.assignedGiftee.className
                                    ? ` • ${session.assignedGiftee.className}`
                                    : ""}
                                </span>
                              </>
                            ) : (
                              <>
                                <Eye className="h-3 w-3" />
                                <span>Reveal Recipient Name</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Clue Tags */}
                    <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/35 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        Their Clues
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {displayedMatch.clues.map((clue) => (
                          <span
                            key={clue}
                            className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                          >
                            #{clue}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#665B5D]">
                        &ldquo;{displayedMatch.vibeNote}&rdquo;
                      </p>
                    </div>

                    {session ? (
                      <div className="mt-4 space-y-2">
                        <button
                          type="button"
                          onClick={onJumpToChat}
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                        >
                          <MessageCircleHeart className="h-4 w-4" />
                          <span>Message {displayedMatch.codename}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveWheelForRegNo(session.regNo)}
                          className="flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
                        >
                          <RotateCw className="h-3.5 w-3.5" />
                          <span>Replay Reveal Animation</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={triggerSpin}
                        disabled={isSpinning}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-900 disabled:opacity-60"
                      >
                        <RotateCw
                          className={`h-4 w-4 ${isSpinning ? "animate-spin" : ""}`}
                        />
                        <span>
                          {isSpinning ? "Shuffling..." : "Spin Sample Match"}
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
