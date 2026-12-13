"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Gift,
  Lock,
  LogOut,
  RotateCw,
  ShieldCheck,
  Shuffle,
  Snowflake,
  Sparkles,
  Ticket,
  UserPlus,
  X,
} from "lucide-react";
import {
  ROSTER_CODENAMES,
  VERIFICATION_ERROR_MESSAGE,
  type DrawStats,
  type VerifiedSantaSession,
} from "@/data/eventData";
import { ChristmasSpinWheel } from "./ChristmasSpinWheel";
import { DrawProgressBadge } from "./DrawProgressBadge";

export type EntryMode = "register" | "login";

interface RegistrationModalProps {
  isOpen: boolean;
  entryMode: EntryMode;
  onChangeEntryMode: (mode: EntryMode) => void;
  onClose: () => void;
  session: VerifiedSantaSession | null;
  drawStats: DrawStats;
  onVerifyLogin: (
    firstName: string,
    regNo: string
  ) => Promise<
    { ok: true; session: VerifiedSantaSession } | { ok: false; error: string }
  >;
  onMarkDrawn: () => Promise<VerifiedSantaSession | null>;
  onLogout: () => Promise<void>;
  onNotify?: (message: string) => void;
}

export function RegistrationModal({
  isOpen,
  entryMode,
  onChangeEntryMode,
  onClose,
  session,
  drawStats,
  onVerifyLogin,
  onMarkDrawn,
  onLogout,
  onNotify,
}: RegistrationModalProps) {
  const modalKey = session
    ? `auth-${session.regNo}`
    : `verify-student-${entryMode}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <VerificationDialogBody
          key={modalKey}
          entryMode={entryMode}
          onChangeEntryMode={onChangeEntryMode}
          onClose={onClose}
          session={session}
          drawStats={drawStats}
          onVerifyLogin={onVerifyLogin}
          onMarkDrawn={onMarkDrawn}
          onLogout={onLogout}
          onNotify={onNotify}
        />
      )}
    </AnimatePresence>
  );
}

interface VerificationDialogBodyProps {
  entryMode: EntryMode;
  onChangeEntryMode: (mode: EntryMode) => void;
  onClose: () => void;
  session: VerifiedSantaSession | null;
  drawStats: DrawStats;
  onVerifyLogin: (
    firstName: string,
    regNo: string
  ) => Promise<
    { ok: true; session: VerifiedSantaSession } | { ok: false; error: string }
  >;
  onMarkDrawn: () => Promise<VerifiedSantaSession | null>;
  onLogout: () => Promise<void>;
  onNotify?: (message: string) => void;
}

type DrawPhase = "ready" | "animating" | "revealed" | "pass";
type DrawGameMode = "wheel" | "cards";

const INITIAL_CARDS = [0, 1, 2, 3, 4, 5];

function shuffleArray(items: number[]): number[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = next[i];
    next[i] = next[j];
    next[j] = tmp;
  }
  // Ensure at least one element moved so shuffle always animates visibly
  if (next.every((val, idx) => val === items[idx]) && next.length > 1) {
    const tmp = next[0];
    next[0] = next[1];
    next[1] = tmp;
  }
  return next;
}

function pickRandomCodename(pool: readonly string[]): string {
  return pool[Math.floor(Math.random() * pool.length)];
}

function VerificationDialogBody({
  entryMode,
  onChangeEntryMode,
  onClose,
  session,
  drawStats,
  onVerifyLogin,
  onMarkDrawn,
  onLogout,
  onNotify,
}: VerificationDialogBodyProps) {
  const [firstName, setFirstName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [revealRecipientName, setRevealRecipientName] = useState(false);

  // First-time draw game state
  const [drawPhase, setDrawPhase] = useState<DrawPhase>(() =>
    session?.hasDrawn ? "pass" : "ready"
  );
  const [gameMode, setGameMode] = useState<DrawGameMode>("wheel");
  const [revealedSession, setRevealedSession] =
    useState<VerifiedSantaSession | null>(null);

  // Card shuffle & flip state
  const [cardOrder, setCardOrder] = useState<number[]>(INITIAL_CARDS);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [pickedCardId, setPickedCardId] = useState<number | null>(null);
  const [rouletteName, setRouletteName] = useState<string | null>(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const timersRef = useRef<number[]>([]);
  const rouletteIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((id) => window.clearTimeout(id));
      if (rouletteIntervalRef.current !== null) {
        window.clearInterval(rouletteIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawPhase !== "animating") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawPhase, onClose]);

  const activeSession = revealedSession ?? session;
  const isInDrawFlow = Boolean(session && drawPhase !== "pass");

  const handleModeSwitch = (nextMode: EntryMode) => {
    onChangeEntryMode(nextMode);
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanFirst = firstName.trim().toLowerCase();
    const cleanReg = regNo.trim().toLowerCase();

    if (!cleanFirst || !cleanReg) {
      setErrorMsg(VERIFICATION_ERROR_MESSAGE);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    const result = await onVerifyLogin(cleanFirst, cleanReg);
    setIsSubmitting(false);

    if (!result.ok) {
      setErrorMsg(result.error);
      return;
    }

    // Returning user (already drew previously) -> NO game! Take directly to website.
    if (result.session.hasDrawn) {
      if (entryMode === "register") {
        onNotify?.(
          `Welcome back, ${result.session.firstName}! Your Secret Santee was already drawn and locked.`
        );
      }
      onClose();
    }
    // Otherwise (!result.session.hasDrawn): modal stays open & transitions to the Draw Game.
  };

  const handleShuffleDeck = () => {
    if (isShuffling || pickedCardId !== null) return;
    setIsShuffling(true);
    setCardOrder((prev) => shuffleArray(prev));
    setShuffleCount((c) => c + 1);
    const id = window.setTimeout(() => {
      setIsShuffling(false);
    }, 420);
    timersRef.current.push(id);
  };

  // Auto-shuffle once when switching into Cards mode for tactile randomness feel
  const handleSelectGameMode = (mode: DrawGameMode) => {
    if (drawPhase !== "ready") return;
    setGameMode(mode);
    if (mode === "cards" && shuffleCount === 0) {
      const id = window.setTimeout(() => {
        setCardOrder((prev) => shuffleArray(prev));
        setShuffleCount(1);
      }, 140);
      timersRef.current.push(id);
    }
  };

  const handlePickCard = async (cardId: number) => {
    if (!session || pickedCardId !== null || isShuffling || drawPhase !== "ready") {
      return;
    }

    setErrorMsg("");
    setPickedCardId(cardId);
    setDrawPhase("animating");

    const updated = await onMarkDrawn();
    if (!updated) {
      setPickedCardId(null);
      setDrawPhase("ready");
      setErrorMsg("Could not lock your draw right now. Please try again.");
      return;
    }

    setRevealedSession(updated);

    const pool = ROSTER_CODENAMES.filter((name) => name !== updated.myCodename);
    let tick = 0;
    setRouletteName(pickRandomCodename(pool));

    rouletteIntervalRef.current = window.setInterval(() => {
      tick += 1;
      setRouletteName(pickRandomCodename(pool));
      if (tick >= 10 && rouletteIntervalRef.current !== null) {
        window.clearInterval(rouletteIntervalRef.current);
        rouletteIntervalRef.current = null;
        setRouletteName(null);
        setIsCardFlipped(true);

        try {
          confetti({
            particleCount: 90,
            spread: 74,
            origin: { y: 0.5 },
            colors: ["#C1121F", "#FFFFFF", "#166534", "#C59B27"],
          });
        } catch {
          // Safe no-op
        }

        const revealTimer = window.setTimeout(() => {
          setDrawPhase("revealed");
        }, 700);
        timersRef.current.push(revealTimer);
      }
    }, 90);
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      const id = window.setTimeout(() => setCopied(false), 1800);
      timersRef.current.push(id);
    } catch {
      setCopied(false);
    }
  };

  const headerTitle = !session
    ? entryMode === "register"
      ? "First-Time Draw Registration"
      : "Returning Student Login"
    : isInDrawFlow
      ? drawPhase === "revealed"
        ? "Your Secret Santee Is Assigned!"
        : "Random Secret Santee Draw"
      : "Your Official Secret Santa Pass";

  const headerSubtitle = !session
    ? entryMode === "register"
      ? "Verify your details to unlock your 1-time random draw"
      : "Already drawn? Enter straight into your Santa Lounge"
    : isInDrawFlow
      ? drawPhase === "revealed"
        ? "Permanently locked for this year's exchange"
        : `Welcome, ${session.firstName}! Spin the wheel or shuffle & pick a card`
      : "Your Secret Santa assignment is permanently locked";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => {
          if (drawPhase !== "animating") onClose();
        }}
        className="fixed inset-0 bg-[#221D1E]/45 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[#F2DCDC] bg-white"
        style={{ boxShadow: "var(--shadow-modal)" }}
      >
        <div className="candy-cane-strip h-1.5 w-full" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F2DCDC] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                session
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-[#FFF0F1] text-[#C1121F]"
              }`}
            >
              {session ? (
                isInDrawFlow ? (
                  <Gift className="h-4 w-4" />
                ) : (
                  <Ticket className="h-4 w-4" />
                )
              ) : entryMode === "register" ? (
                <UserPlus className="h-4 w-4" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
            </span>
            <div>
              <h2
                id="join-modal-title"
                className="font-display text-base font-bold text-[#221D1E]"
              >
                {headerTitle}
              </h2>
              <p className="text-[11px] font-medium text-[#665B5D]">
                {headerSubtitle}
              </p>
            </div>
          </div>
          {drawPhase !== "animating" && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#665B5D] hover:bg-[#FFF0F1] hover:text-[#C1121F]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="overflow-y-auto p-6">
          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-[#C1121F]/30 bg-[#FFF0F1] px-3.5 py-2.5 text-xs font-semibold text-[#C1121F]"
            >
              {errorMsg}
            </div>
          )}

          {!session ? (
            <div className="space-y-5">
              {/* Two Clear Entry Paths: First-Time Register vs Returning Login */}
              <div
                role="tablist"
                aria-label="Choose entry method"
                className="grid grid-cols-2 gap-1.5 rounded-full border border-[#F2DCDC] bg-[#FFF8F8] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={entryMode === "register"}
                  onClick={() => handleModeSwitch("register")}
                  className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                    entryMode === "register"
                      ? "bg-[#C1121F] text-white shadow-xs"
                      : "text-[#665B5D] hover:text-[#221D1E]"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>First-Time Draw</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={entryMode === "login"}
                  onClick={() => handleModeSwitch("login")}
                  className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                    entryMode === "login"
                      ? "bg-emerald-800 text-white shadow-xs"
                      : "text-[#665B5D] hover:text-[#221D1E]"
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Returning Login</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div
                  className={`rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                    entryMode === "register"
                      ? "border-[#F2DCDC] bg-[#FFF8F8] text-[#221D1E]"
                      : "border-emerald-200/80 bg-emerald-50/45 text-emerald-900"
                  }`}
                >
                  {entryMode === "register" ? (
                    <>
                      Enter your <strong>First Name</strong> (first word on the
                      Eulim roster) and <strong>Registration No.</strong> to
                      start your interactive <strong>Secret Santee Draw</strong>.
                    </>
                  ) : (
                    <>
                      Already completed your draw? Log in with your{" "}
                      <strong>First Name</strong> and{" "}
                      <strong>Registration No.</strong> to go straight to your
                      match &amp; anonymous chats.
                    </>
                  )}
                </div>

                <div className="divide-y divide-[#F2DCDC] overflow-hidden rounded-2xl border border-[#E6C5C7] bg-white">
                  <div className="px-4 py-3.5">
                    <label
                      htmlFor="santa-first-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#665B5D]"
                    >
                      First Name <span className="text-[#C1121F]">*</span>
                    </label>
                    <input
                      id="santa-first-name"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder="Enter your first name"
                      className="mt-1 w-full bg-transparent text-sm font-medium text-[#221D1E] placeholder:text-[#665B5D]/50 focus:outline-none"
                    />
                  </div>

                  <div className="px-4 py-3.5">
                    <label
                      htmlFor="santa-reg-no"
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#665B5D]"
                    >
                      Registration Number{" "}
                      <span className="text-[#C1121F]">*</span>
                    </label>
                    <input
                      id="santa-reg-no"
                      type="text"
                      required
                      inputMode="numeric"
                      value={regNo}
                      onChange={(e) => {
                        setRegNo(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder="Enter your registration number"
                      className="mt-1 w-full bg-transparent text-sm font-medium tabular-nums text-[#221D1E] placeholder:text-[#665B5D]/50 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors disabled:opacity-60 ${
                    entryMode === "register"
                      ? "bg-[#C1121F] hover:bg-[#9B0E18]"
                      : "bg-emerald-800 hover:bg-green-900"
                  }`}
                >
                  {entryMode === "register" ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                  <span>
                    {isSubmitting
                      ? "Verifying Roster..."
                      : entryMode === "register"
                        ? "Register & Start Random Draw"
                        : "Login to Santa Lounge"}
                  </span>
                </button>
              </form>
            </div>
          ) : isInDrawFlow ? (
            <div className="space-y-4">
              {/* First-visit notice if they originally clicked Login */}
              {entryMode === "login" && drawPhase === "ready" && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/75 px-3.5 py-2.5 text-xs font-medium text-amber-900">
                  First visit detected for{" "}
                  <strong>{session.firstName}</strong> — complete this 1-time
                  random draw to assign your Secret Santee!
                </div>
              )}

              {/* Identity & Live Pool Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/50 px-4 py-2.5 text-xs text-emerald-900">
                <span>
                  Your Codename:{" "}
                  <strong className="font-bold">{session.myCodename}</strong>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  <Lock className="h-3 w-3" />
                  {drawPhase === "revealed" ? "Locked In" : "1-Time Random Draw"}
                </span>
              </div>

              {drawPhase === "revealed" && activeSession ? (
                /* Celebration Reveal View */
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/45 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#665B5D]">
                        You Are Secret Santa For
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl font-extrabold text-[#C1121F]">
                        {activeSession.assignedGiftee.codename}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-bold text-emerald-800">
                      <Lock className="h-3 w-3 text-emerald-700" />
                      Permanently Locked
                    </span>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setRevealRecipientName((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
                    >
                      {revealRecipientName ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>
                            {activeSession.assignedGiftee.name}
                            {activeSession.assignedGiftee.className
                              ? ` • ${activeSession.assignedGiftee.className}`
                              : ""}
                          </span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Tap to Reveal Real Name</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-xl border border-emerald-200/80 bg-white p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      Their Clues
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeSession.assignedGiftee.clues.map((clue) => (
                        <span
                          key={clue}
                          className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
                        >
                          #{clue}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-[#665B5D]">
                      &ldquo;{activeSession.assignedGiftee.bioHint}&rdquo;
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9B0E18]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Enter Secret Santa Lounge</span>
                  </button>
                </motion.div>
              ) : (
                /* Interactive Randomness Game Stage (Spin Wheel OR Shuffle & Pick Cards) */
                <>
                  {drawPhase === "ready" && (
                    <div className="grid grid-cols-2 gap-1.5 rounded-full border border-[#F2DCDC] bg-[#FFF8F8] p-1">
                      <button
                        type="button"
                        onClick={() => handleSelectGameMode("wheel")}
                        className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                          gameMode === "wheel"
                            ? "bg-[#C1121F] text-white shadow-xs"
                            : "text-[#665B5D] hover:text-[#221D1E]"
                        }`}
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                        <span>Spin the Wheel</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectGameMode("cards")}
                        className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                          gameMode === "cards"
                            ? "bg-emerald-800 text-white shadow-xs"
                            : "text-[#665B5D] hover:text-[#221D1E]"
                        }`}
                      >
                        <Shuffle className="h-3.5 w-3.5" />
                        <span>Shuffle &amp; Pick Card</span>
                      </button>
                    </div>
                  )}

                  {gameMode === "wheel" ? (
                    <ChristmasSpinWheel
                      studentRegNo={session.regNo}
                      myCodename={session.myCodename}
                      assignedCodename={
                        revealedSession?.assignedGiftee.codename ?? null
                      }
                      onRequestDraw={async () => {
                        setDrawPhase("animating");
                        const updated = await onMarkDrawn();
                        if (!updated) {
                          setDrawPhase("ready");
                          setErrorMsg(
                            "Could not lock your draw right now. Please try again."
                          );
                          return null;
                        }
                        setRevealedSession(updated);
                        return updated.assignedGiftee.codename;
                      }}
                      onSpinStart={() => setDrawPhase("animating")}
                      onSpinComplete={() => setDrawPhase("revealed")}
                    />
                  ) : (
                    <div className="space-y-4">
                      {/* Shuffle Toolbar */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-medium text-[#665B5D]">
                          {rouletteName ? (
                            <span className="font-semibold text-[#C1121F]">
                              Drawing from pool: {rouletteName}...
                            </span>
                          ) : pickedCardId !== null ? (
                            <span className="font-semibold text-emerald-800">
                              Match drawn! Flipping card...
                            </span>
                          ) : shuffleCount > 0 ? (
                            <span>
                              Deck shuffled {shuffleCount}x — tap any card to
                              draw
                            </span>
                          ) : (
                            <span>Shuffle the deck or tap any card to draw</span>
                          )}
                        </p>

                        <button
                          type="button"
                          disabled={isShuffling || pickedCardId !== null}
                          onClick={handleShuffleDeck}
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 disabled:opacity-50"
                        >
                          <Shuffle
                            className={`h-3.5 w-3.5 ${isShuffling ? "animate-spin" : ""}`}
                          />
                          <span>Shuffle Deck</span>
                        </button>
                      </div>

                      {/* 6 Shuffling Mystery Cards */}
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {cardOrder.map((cardId) => {
                          const isSelected = pickedCardId === cardId;
                          const isOther = pickedCardId !== null && !isSelected;
                          const isRed = cardId % 2 === 0;

                          return (
                            <motion.button
                              key={cardId}
                              layout
                              transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 24,
                              }}
                              type="button"
                              disabled={pickedCardId !== null || isShuffling}
                              onClick={() => void handlePickCard(cardId)}
                              aria-label={`Mystery card ${cardId + 1}`}
                              className={`group relative h-32 w-full rounded-2xl text-left transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                                isOther ? "opacity-35" : "opacity-100"
                              }`}
                              style={{ perspective: "1000px" }}
                            >
                              <div
                                className="relative h-full w-full transition-transform duration-700"
                                style={{
                                  transformStyle: "preserve-3d",
                                  transitionTimingFunction:
                                    "cubic-bezier(0.22, 1, 0.36, 1)",
                                  transform:
                                    isSelected && isCardFlipped
                                      ? "rotateY(180deg)"
                                      : "rotateY(0deg)",
                                }}
                              >
                                {/* Card Back */}
                                <div
                                  className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#C59B27]/85 p-3 text-white shadow-sm transition-transform group-hover:-translate-y-0.5 ${
                                    isRed ? "bg-red-700" : "bg-emerald-800"
                                  } ${isSelected && !isCardFlipped ? "ring-4 ring-[#C59B27]/45" : ""}`}
                                  style={{ backfaceVisibility: "hidden" }}
                                >
                                  <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C59B27]/65 bg-white/5 px-1.5 text-center">
                                    {isSelected && rouletteName ? (
                                      <>
                                        <Sparkles className="h-4 w-4 animate-spin text-[#FBF4DC]" />
                                        <span className="mt-1.5 line-clamp-2 text-[11px] font-bold leading-tight text-[#FBF4DC]">
                                          {rouletteName}
                                        </span>
                                      </>
                                    ) : isRed ? (
                                      <>
                                        <span className="font-display text-2xl font-extrabold text-[#FBF4DC]">
                                          ?
                                        </span>
                                        <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/85">
                                          Pick Card
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <Snowflake className="h-6 w-6 text-[#FBF4DC]" />
                                        <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/85">
                                          Pick Card
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </div>

                                {/* Card Front (Revealed Match) */}
                                <div
                                  className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#C59B27] bg-white p-2.5 text-center shadow-md"
                                  style={{
                                    backfaceVisibility: "hidden",
                                    transform: "rotateY(180deg)",
                                  }}
                                >
                                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800">
                                    Your Match
                                  </span>
                                  <p className="mt-1.5 font-display text-sm font-extrabold leading-tight text-[#C1121F]">
                                    {activeSession?.assignedGiftee.codename}
                                  </p>
                                </div>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              <DrawProgressBadge
                stats={activeSession?.drawStats ?? drawStats}
                compact
              />
            </div>
          ) : (
            /* Returning User Official Pass View */
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#F2DCDC] bg-white shadow-xs">
                <div className="flex items-center justify-between bg-[#C1121F] px-5 py-4 text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                      Your Secret Codename
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold">
                      {session.myCodename}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                    <Lock className="h-3 w-3 text-emerald-700" />
                    LOCKED
                  </span>
                </div>

                <div className="space-y-4 p-5 text-sm">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                        Verified Student
                      </span>
                      <p className="mt-0.5 font-semibold text-[#221D1E]">
                        {session.fullName}
                      </p>
                      {session.className && (
                        <p className="text-xs text-[#665B5D]">
                          {session.className}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                        You Are Santa For
                      </span>
                      <p className="mt-0.5 font-bold text-[#C1121F]">
                        {session.assignedGiftee.codename}
                      </p>
                      <button
                        type="button"
                        onClick={() => setRevealRecipientName((v) => !v)}
                        className="mt-1 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                      >
                        {revealRecipientName ? (
                          <>
                            <EyeOff className="h-3 w-3" />
                            <span>
                              {session.assignedGiftee.name}
                              {session.assignedGiftee.className
                                ? ` (${session.assignedGiftee.className})`
                                : ""}
                            </span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3 w-3" />
                            <span>Tap to Reveal Name</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                      Your Clues Sent to Your Santa
                    </span>
                    {session.cluesLocked && session.clueTags.length > 0 ? (
                      <div className="mt-1.5 space-y-1.5">
                        <div className="flex flex-wrap gap-1.5">
                          {session.clueTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                        {session.bioHint && (
                          <p className="text-xs text-[#665B5D]">
                            &ldquo;{session.bioHint}&rdquo;
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1 text-xs text-[#665B5D]">
                        Not set yet — save your 3 Clue Tags &amp; Bio/Hint once
                        inside the Santa Chat lounge below!
                      </p>
                    )}
                  </div>
                </div>

                <div className="relative flex items-center px-5">
                  <div className="h-5 w-5 -translate-x-7 rounded-full border border-[#F2DCDC] bg-white" />
                  <div className="flex-1 border-t-2 border-dashed border-[#F2DCDC]" />
                  <div className="h-5 w-5 translate-x-7 rounded-full border border-[#F2DCDC] bg-white" />
                </div>

                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                      Registration No.
                    </span>
                    <p className="font-display text-lg font-extrabold tabular-nums text-[#C1121F]">
                      {session.regNo}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(session.regNo)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DCDC] bg-white px-4 py-2 text-xs font-semibold text-[#221D1E] hover:bg-[#FFF0F1] hover:text-[#C1121F]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Reg No.</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <DrawProgressBadge stats={drawStats} compact />

              <div className="flex items-center justify-between text-xs text-[#665B5D]">
                <button
                  type="button"
                  onClick={async () => {
                    await onLogout();
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#665B5D] hover:text-[#C1121F] hover:underline"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Log Out</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#C1121F] px-5 py-2 font-semibold text-white hover:bg-[#9B0E18]"
                >
                  Back to Santa Chat
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
