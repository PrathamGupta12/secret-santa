"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { ROSTER_CODENAMES } from "@/data/eventData";

const SLICE_COUNT = 10;
const SLICE_DEG = 360 / SLICE_COUNT; // 36 deg per slice
const SPIN_DURATION_MS = 4500;
const FULL_ROTATIONS = 6; // 6 full 360-degree spins (within 5-7 range)

/** Evaluates cubic-bezier(0.12, 0.85, 0.18, 1) y(x) for pointer tick timing */
function evaluateSpinBezier(t: number): number {
  const x1 = 0.12;
  const y1 = 0.85;
  const x2 = 0.18;
  const y2 = 1.0;

  const sampleX = (u: number) =>
    3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
  const sampleY = (u: number) =>
    3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;

  // Binary search u for given x = t
  let low = 0;
  let high = 1;
  for (let i = 0; i < 14; i += 1) {
    const mid = (low + high) * 0.5;
    if (sampleX(mid) < t) low = mid;
    else high = mid;
  }
  return sampleY((low + high) * 0.5);
}

function polarToCartesian(cx: number, cy: number, r: number, angleDegFromTop: number) {
  const rad = ((angleDegFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg <= 180 ? "0" : "1";
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

interface ChristmasSpinWheelProps {
  studentRegNo: string;
  myCodename: string;
  assignedCodename: string | null;
  isReplay?: boolean;
  autoStart?: boolean;
  onRequestDraw?: () => Promise<string | null>;
  onSpinStart: () => void;
  onSpinComplete: () => void;
}

export function ChristmasSpinWheel({
  studentRegNo,
  myCodename,
  assignedCodename,
  isReplay = false,
  autoStart = false,
  onRequestDraw,
  onSpinStart,
  onSpinComplete,
}: ChristmasSpinWheelProps) {
  const initialResolved =
    assignedCodename && assignedCodename !== "Mystery Match"
      ? assignedCodename
      : null;
  const [resolvedCodename, setResolvedCodename] = useState<string | null>(
    initialResolved
  );
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [hasLanded, setHasLanded] = useState(false);
  const [pointerKickDeg, setPointerKickDeg] = useState(0);

  const turnsRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const kickTimeoutRef = useRef<number | null>(null);
  const autoStartedRef = useRef(false);

  const activeTargetCodename =
    resolvedCodename ??
    (assignedCodename && assignedCodename !== "Mystery Match"
      ? assignedCodename
      : null);

  // Deterministic slice index & real Eulim codename population for this student
  const { slices, targetIndex } = useMemo(() => {
    const seed = hashString(studentRegNo);
    const chosenTarget = seed % SLICE_COUNT;

    const candidates = ROSTER_CODENAMES.filter(
      (name) => name !== activeTargetCodename && name !== myCodename
    );
    const startOffset = seed % candidates.length;
    const decoys: string[] = [];
    for (let i = 0; i < SLICE_COUNT; i += 1) {
      decoys.push(candidates[(startOffset + i) % candidates.length]);
    }

    const built: string[] = [];
    let dIdx = 0;
    for (let i = 0; i < SLICE_COUNT; i += 1) {
      if (i === chosenTarget) {
        built.push(activeTargetCodename ?? decoys[SLICE_COUNT - 1]);
      } else {
        built.push(decoys[dIdx]);
        dIdx += 1;
      }
    }

    return { slices: built, targetIndex: chosenTarget };
  }, [studentRegNo, myCodename, activeTargetCodename]);

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (kickTimeoutRef.current !== null) {
      window.clearTimeout(kickTimeoutRef.current);
      kickTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const startSpin = useCallback(async () => {
    if (isSpinning || isPreparing || hasLanded) return;

    let finalCodename = activeTargetCodename;
    if (!finalCodename && onRequestDraw) {
      setIsPreparing(true);
      onSpinStart();
      finalCodename = await onRequestDraw();
      setIsPreparing(false);
      if (!finalCodename) return;
      setResolvedCodename(finalCodename);
    } else {
      onSpinStart();
    }

    clearTimers();
    setIsSpinning(true);
    setHasLanded(false);

    // Target slice center in degrees clockwise from 12 o'clock:
    const sliceCenterDeg = targetIndex * SLICE_DEG + SLICE_DEG / 2;
    const targetOffsetDeg = (360 - sliceCenterDeg) % 360;

    const startDeg = rotationDeg;
    const nextTurns = turnsRef.current + FULL_ROTATIONS;
    turnsRef.current = nextTurns;
    const endDeg = nextTurns * 360 + targetOffsetDeg;
    const deltaDeg = endDeg - startDeg;

    // Trigger CSS transform on next paint so transition always animates cleanly
    window.requestAnimationFrame(() => {
      setRotationDeg(endDeg);
    });

    // Sync top pointer tick bounce with the wheel's deceleration curve
    const startTime = performance.now();
    let lastBucket = Math.floor(startDeg / SLICE_DEG);

    const animateTicks = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / SPIN_DURATION_MS);
      const eased = evaluateSpinBezier(t);
      const currentAngle = startDeg + deltaDeg * eased;
      const bucket = Math.floor(currentAngle / SLICE_DEG);

      if (bucket > lastBucket && t < 0.995) {
        lastBucket = bucket;
        setPointerKickDeg(-16);
        if (kickTimeoutRef.current !== null) {
          window.clearTimeout(kickTimeoutRef.current);
        }
        kickTimeoutRef.current = window.setTimeout(() => {
          setPointerKickDeg(0);
        }, 75);
      }

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(animateTicks);
      } else {
        setPointerKickDeg(0);
      }
    };

    rafRef.current = window.requestAnimationFrame(animateTicks);

    timeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setHasLanded(true);
      setPointerKickDeg(0);

      try {
        confetti({
          particleCount: 90,
          spread: 74,
          origin: { y: 0.48 },
          colors: ["#C8102E", "#FFFFFF", "#166534", "#C59B27"],
        });
      } catch {
        // Safe no-op
      }

      // Give the user a brief beat to see the pointer resting on their winning slice
      timeoutRef.current = window.setTimeout(() => {
        onSpinComplete();
      }, 950);
    }, SPIN_DURATION_MS + 60);
  }, [
    isSpinning,
    isPreparing,
    hasLanded,
    activeTargetCodename,
    onRequestDraw,
    onSpinStart,
    clearTimers,
    targetIndex,
    rotationDeg,
    onSpinComplete,
  ]);

  useEffect(() => {
    if (autoStart && !autoStartedRef.current) {
      autoStartedRef.current = true;
      const id = window.setTimeout(() => {
        startSpin();
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [autoStart, startSpin]);

  // 20 rim gold pins evenly spaced around the wheel
  const rimPins = useMemo(
    () =>
      Array.from({ length: SLICE_COUNT * 2 }, (_, idx) =>
        polarToCartesian(160, 160, 145.5, idx * (360 / (SLICE_COUNT * 2)))
      ),
    []
  );

  return (
    <div className="flex flex-col items-center">
      {/* Wheel Stage */}
      <div className="relative mx-auto flex h-[272px] w-[272px] items-center justify-center sm:h-[296px] sm:w-[296px]">
        {/* Top Pointer Tick Marker */}
        <div
          className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2"
          aria-hidden="true"
        >
          <div
            style={{
              transform: `rotate(${pointerKickDeg}deg)`,
              transformOrigin: "50% 6px",
              transition: "transform 70ms ease-out",
            }}
          >
            <svg width="28" height="34" viewBox="0 0 28 34" fill="none">
              <path
                d="M14 32 L4 10 C2.5 5.5 6 1.5 14 1.5 C22 1.5 25.5 5.5 24 10 Z"
                fill="#C59B27"
                stroke="#FFFFFF"
                strokeWidth="2.2"
              />
              <circle cx="14" cy="10" r="3.2" fill="#C8102E" />
            </svg>
          </div>
        </div>

        {/* Soft Festive Rim Glow */}
        <div
          className="absolute inset-2 rounded-full bg-emerald-800/10 blur-md"
          aria-hidden="true"
        />

        {/* Rotating SVG Wheel */}
        <div
          className="relative h-full w-full"
          style={{
            transform: `rotate(${rotationDeg}deg)`,
            transition: isSpinning
              ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.12, 0.85, 0.18, 1)`
              : "none",
          }}
        >
          <svg
            viewBox="0 0 320 320"
            className="h-full w-full drop-shadow-md"
            role="img"
            aria-label="Christmas Secret Santa draw wheel"
          >
            {/* Outer Warm Cream Frame */}
            <circle
              cx="160"
              cy="160"
              r="153"
              fill="#FFFDF9"
              stroke="#E6C5C7"
              strokeWidth="3"
            />

            {/* Gold Pin Dots Around the Rim */}
            {rimPins.map((pin, idx) => (
              <circle
                key={idx}
                cx={pin.x}
                cy={pin.y}
                r={idx % 2 === 0 ? 2.6 : 1.9}
                fill={idx % 2 === 0 ? "#C59B27" : "#D62828"}
                opacity="0.9"
              />
            ))}

            {/* 10 Alternating Festive Red & Pine-Green Slices */}
            {slices.map((label, idx) => {
              const startDeg = idx * SLICE_DEG;
              const endDeg = startDeg + SLICE_DEG;
              const midDeg = startDeg + SLICE_DEG / 2;
              const isRed = idx % 2 === 0;
              const fontSize =
                label.length >= 15 ? 7.6 : label.length >= 13 ? 8.3 : 9.4;

              return (
                <g key={`${idx}-${label}`}>
                  <path
                    d={createSlicePath(160, 160, 138, startDeg, endDeg)}
                    fill={isRed ? "#C8102E" : "#166534"}
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                  />
                  <text
                    x="248"
                    y="163"
                    fill="#FFFFFF"
                    fontSize={fontSize}
                    fontWeight="700"
                    textAnchor="middle"
                    transform={`rotate(${midDeg - 90}, 160, 160)`}
                    style={{ letterSpacing: "0.01em" }}
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* Inner White Separator Ring */}
            <circle
              cx="160"
              cy="160"
              r="40"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* Centered "Eulim Santa" Hub Button */}
        <button
          type="button"
          onClick={() => void startSpin()}
          disabled={isSpinning || isPreparing || hasLanded}
          aria-label="Spin the Christmas wheel to reveal your match"
          className="group absolute z-10 flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full border-[3px] border-[#C59B27] bg-white text-center shadow-md transition-transform hover:scale-105 active:scale-95 disabled:cursor-default disabled:hover:scale-100"
        >
          <span className="font-display text-[11px] font-extrabold leading-tight text-[#C8102E]">
            Eulim
          </span>
          <span className="font-display text-[11px] font-extrabold leading-tight text-[#166534]">
            Santa
          </span>
          {!isSpinning && !isPreparing && !hasLanded && (
            <span className="mt-0.5 text-[8px] font-bold uppercase tracking-wider text-[#C59B27]">
              Spin
            </span>
          )}
        </button>
      </div>

      {/* Primary Spin Action Below Wheel */}
      {hasLanded ? (
        <div className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800">
          <Sparkles className="h-4 w-4 text-emerald-700" />
          <span>Matched: {activeTargetCodename}!</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => void startSpin()}
          disabled={isSpinning || isPreparing}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#C8102E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#9B0E18] disabled:cursor-not-allowed disabled:opacity-75"
        >
          <Sparkles
            className={`h-4 w-4 ${isSpinning || isPreparing ? "animate-spin" : ""}`}
          />
          <span>
            {isPreparing
              ? "Locking Your Random Draw..."
              : isSpinning
                ? isReplay
                  ? "Replaying Your Reveal..."
                  : "Spinning for Your Secret Santee..."
                : isReplay
                  ? "Replay Reveal Spin"
                  : "Spin to Draw My Secret Santee"}
          </span>
        </button>
      )}
    </div>
  );
}
