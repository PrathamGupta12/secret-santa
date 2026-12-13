"use client";

import React, { useEffect, useState } from "react";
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
  ShieldCheck,
  Snowflake,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";
import {
  VERIFICATION_ERROR_MESSAGE,
  type DrawStats,
  type VerifiedSantaSession,
} from "@/data/eventData";
import { DrawProgressBadge } from "./DrawProgressBadge";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: VerifiedSantaSession | null;
  drawStats: DrawStats;
  onVerifyLogin: (
    firstName: string,
    regNo: string
  ) => Promise<{ ok: true; session: VerifiedSantaSession } | { ok: false; error: string }>;
  onMarkDrawn: () => void;
  onLogout: () => Promise<void>;
}

export function RegistrationModal({
  isOpen,
  onClose,
  session,
  drawStats,
  onVerifyLogin,
  onMarkDrawn,
  onLogout,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const modalKey = session ? `auth-${session.regNo}` : "verify-student";

  return (
    <AnimatePresence>
      {isOpen && (
        <VerificationDialogBody
          key={modalKey}
          onClose={onClose}
          session={session}
          drawStats={drawStats}
          onVerifyLogin={onVerifyLogin}
          onMarkDrawn={onMarkDrawn}
          onLogout={onLogout}
        />
      )}
    </AnimatePresence>
  );
}

interface VerificationDialogBodyProps {
  onClose: () => void;
  session: VerifiedSantaSession | null;
  drawStats: DrawStats;
  onVerifyLogin: (
    firstName: string,
    regNo: string
  ) => Promise<{ ok: true; session: VerifiedSantaSession } | { ok: false; error: string }>;
  onMarkDrawn: () => void;
  onLogout: () => Promise<void>;
}

const MYSTERY_CARDS = [0, 1, 2, 3, 4, 5] as const;

function VerificationDialogBody({
  onClose,
  session,
  drawStats,
  onVerifyLogin,
  onMarkDrawn,
  onLogout,
}: VerificationDialogBodyProps) {
  const [firstName, setFirstName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [revealRecipientName, setRevealRecipientName] = useState(false);

  // Mystery card pick state (only used when !session.hasDrawn on arrival)
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [hasFlippedReveal, setHasFlippedReveal] = useState(false);
  const [showPassAfterPick, setShowPassAfterPick] = useState(false);

  const isPickingMysteryCard = Boolean(
    session && (!session.hasDrawn || (selectedCard !== null && !showPassAfterPick))
  );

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
  };

  const handlePickCard = (cardIdx: number) => {
    if (!session || selectedCard !== null) return;
    setSelectedCard(cardIdx);
    onMarkDrawn();

    window.setTimeout(() => {
      setHasFlippedReveal(true);
      try {
        confetti({
          particleCount: 85,
          spread: 72,
          origin: { y: 0.5 },
          colors: ["#C1121F", "#FFFFFF", "#166534", "#C59B27"],
        });
      } catch {
        // Safe no-op
      }
    }, 420);
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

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
        onClick={onClose}
        className="fixed inset-0 bg-[#221D1E]/40 backdrop-blur-xs"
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
                isPickingMysteryCard ? (
                  <Gift className="h-4 w-4" />
                ) : (
                  <Ticket className="h-4 w-4" />
                )
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
            </span>
            <div>
              <h2
                id="join-modal-title"
                className="font-display text-base font-bold text-[#221D1E]"
              >
                {session
                  ? isPickingMysteryCard
                    ? "Pick Your Mystery Santa Card"
                    : "Your Official Secret Santa Pass"
                  : "Student Verification"}
              </h2>
              <p className="text-[11px] font-medium text-[#665B5D]">
                {session
                  ? isPickingMysteryCard
                    ? `Welcome, ${session.firstName}! Tap any card to reveal your match`
                    : "Your Secret Santa assignment is permanently locked"
                  : "Verify with your First Name & Registration No."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#665B5D] hover:bg-[#FFF0F1] hover:text-[#C1121F]"
          >
            <X className="h-4 w-4" />
          </button>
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
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/45 px-4 py-3 text-xs leading-relaxed text-emerald-900">
                Enter your <strong>First Name</strong> (matching the first word
                on the Eulim roster) and your{" "}
                <strong>Registration Number</strong> to open your locked
                Secret Santa session.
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
                    Registration Number <span className="text-[#C1121F]">*</span>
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
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18] disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isSubmitting
                    ? "Verifying Roster..."
                    : "Verify & View My Official Match"}
                </span>
              </button>
            </form>
          ) : isPickingMysteryCard ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/50 px-4 py-2.5 text-xs text-emerald-900">
                <span>
                  Your Codename:{" "}
                  <strong className="font-bold">{session.myCodename}</strong>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  <Lock className="h-3 w-3" />
                  1-Time Draw
                </span>
              </div>

              {/* 6 Face-Down Mystery Cards (Alternating Red & Pine-Green) */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {MYSTERY_CARDS.map((cardIdx) => {
                  const isSelected = selectedCard === cardIdx;
                  const isOther = selectedCard !== null && !isSelected;
                  const isRed = cardIdx % 2 === 0;

                  return (
                    <button
                      key={cardIdx}
                      type="button"
                      disabled={selectedCard !== null}
                      onClick={() => handlePickCard(cardIdx)}
                      aria-label={`Mystery card ${cardIdx + 1}`}
                      className={`group relative h-32 w-full rounded-2xl text-left transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                        isOther ? "opacity-45" : "opacity-100"
                      }`}
                      style={{ perspective: "1000px" }}
                    >
                      <div
                        className="relative h-full w-full transition-transform duration-700"
                        style={{
                          transformStyle: "preserve-3d",
                          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                          transform: isSelected ? "rotateY(180deg)" : "rotateY(0deg)",
                        }}
                      >
                        {/* Card Back (Face-Down) */}
                        <div
                          className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#C59B27]/80 p-3 text-white shadow-sm transition-transform group-hover:-translate-y-0.5 ${
                            isRed ? "bg-red-700" : "bg-emerald-800"
                          }`}
                          style={{ backfaceVisibility: "hidden" }}
                        >
                          <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C59B27]/65 bg-white/5">
                            {isRed ? (
                              <span className="font-display text-2xl font-extrabold text-[#FBF4DC]">
                                ?
                              </span>
                            ) : (
                              <Snowflake className="h-6 w-6 text-[#FBF4DC]" />
                            )}
                            <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/85">
                              Tap to Flip
                            </span>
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
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200">
                            Your Match
                          </span>
                          <p className="mt-1.5 font-display text-sm font-extrabold leading-tight text-[#C1121F]">
                            {session.assignedGiftee.codename}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Revealed Match Details + CTA after flipping */}
              {hasFlippedReveal && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/45 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#665B5D]">
                        You Are Secret Santa For
                      </p>
                      <h3 className="font-display text-xl font-extrabold text-[#C1121F]">
                        {session.assignedGiftee.codename}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                      <Lock className="h-3 w-3 text-emerald-700" />
                      Permanently Locked
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRevealRecipientName((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    {revealRecipientName ? (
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
                        <span>Tap to Reveal Name</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {session.assignedGiftee.clues.map((clue) => (
                      <span
                        key={clue}
                        className="rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
                      >
                        #{clue}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPassAfterPick(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                  >
                    <Ticket className="h-4 w-4" />
                    <span>View Official Secret Santa Pass</span>
                  </button>
                </motion.div>
              )}

              <DrawProgressBadge stats={drawStats} compact />
            </div>
          ) : (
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
