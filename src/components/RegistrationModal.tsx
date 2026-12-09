"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Gift, RefreshCw, Sparkles, Ticket, X } from "lucide-react";
import {
  SAMPLE_MATCHES,
  SUGGESTED_CLUE_TAGS,
  type SecretSantaRegistration,
} from "@/data/eventData";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingRegistration: SecretSantaRegistration | null;
  onSaveRegistration: (reg: SecretSantaRegistration) => void;
  onResetRegistration: () => void;
}

const MY_CODENAMES = [
  "Crimson Snowman",
  "Velvet Reindeer",
  "Candy Cane Elf",
  "Rudolph's Spark",
  "Merry Snowflake",
  "Santa's Comet",
];

function generateCode(): string {
  return `SANTA-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function RegistrationModal({
  isOpen,
  onClose,
  existingRegistration,
  onSaveRegistration,
  onResetRegistration,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const modalKey = existingRegistration
    ? `pass-${existingRegistration.participantCode}`
    : "join-new";

  return (
    <AnimatePresence>
      {isOpen && (
        <JoinDialogBody
          key={modalKey}
          onClose={onClose}
          existingRegistration={existingRegistration}
          onSaveRegistration={onSaveRegistration}
          onResetRegistration={onResetRegistration}
        />
      )}
    </AnimatePresence>
  );
}

interface JoinDialogBodyProps {
  onClose: () => void;
  existingRegistration: SecretSantaRegistration | null;
  onSaveRegistration: (reg: SecretSantaRegistration) => void;
  onResetRegistration: () => void;
}

function JoinDialogBody({
  onClose,
  existingRegistration,
  onSaveRegistration,
  onResetRegistration,
}: JoinDialogBodyProps) {
  const [view, setView] = useState<"form" | "pass">(
    existingRegistration ? "pass" : "form"
  );
  const [fullName, setFullName] = useState(existingRegistration?.fullName ?? "");
  const [campusEmail, setCampusEmail] = useState(
    existingRegistration?.campusEmail ?? ""
  );
  const [clueTags, setClueTags] = useState<string[]>(
    existingRegistration?.clueTags ?? ["Coffee & Cocoa", "Chocolates", "Surprise Me"]
  );
  const [customTag, setCustomTag] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleTag = (tag: string) => {
    setClueTags((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag);
      if (prev.length >= 3) return [...prev.slice(1), tag];
      return [...prev, tag];
    });
  };

  const addCustomTag = () => {
    const clean = customTag.trim();
    if (!clean) return;
    if (!clueTags.includes(clean)) {
      setClueTags((prev) =>
        prev.length >= 3 ? [...prev.slice(1), clean] : [...prev, clean]
      );
    }
    setCustomTag("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!campusEmail.trim() || !campusEmail.includes("@")) {
      setErrorMsg("Please enter your college email address.");
      return;
    }
    if (clueTags.length === 0) {
      setErrorMsg("Pick at least 1 clue for your Secret Santa.");
      return;
    }

    const nameHash = Array.from(fullName.trim()).reduce(
      (acc, ch) => acc + ch.charCodeAt(0),
      0
    );

    const registration: SecretSantaRegistration = {
      fullName: fullName.trim(),
      campusEmail: campusEmail.trim().toLowerCase(),
      clueTags: clueTags.slice(0, 3),
      participantCode: existingRegistration?.participantCode ?? generateCode(),
      myCodename:
        existingRegistration?.myCodename ??
        MY_CODENAMES[nameHash % MY_CODENAMES.length],
      assignedGiftee:
        existingRegistration?.assignedGiftee ??
        SAMPLE_MATCHES[(nameHash + 1) % SAMPLE_MATCHES.length],
    };

    onSaveRegistration(registration);
    setErrorMsg("");
    setView("pass");

    try {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.5 },
        colors: ["#C1121F", "#FFFFFF", "#D62828", "#C59B27"],
      });
    } catch {
      // Safe no-op
    }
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
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0F1] text-[#C1121F]">
              {view === "pass" ? (
                <Ticket className="h-4 w-4" />
              ) : (
                <Gift className="h-4 w-4" />
              )}
            </span>
            <div>
              <h2
                id="join-modal-title"
                className="font-display text-base font-bold text-[#221D1E]"
              >
                {view === "pass"
                  ? "Your Secret Santa Pass"
                  : "Join Eulim Secret Santa"}
              </h2>
              <p className="text-[11px] font-medium text-[#665B5D]">
                {view === "pass"
                  ? "You're matched! Start chatting anonymously."
                  : "Takes 20 seconds • Get matched instantly"}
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

          {view === "form" ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="divide-y divide-[#F2DCDC] overflow-hidden rounded-2xl border border-[#E6C5C7] bg-white">
                <div className="px-4 py-3">
                  <label
                    htmlFor="santa-name"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#665B5D]"
                  >
                    Your Name
                  </label>
                  <input
                    id="santa-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Verma"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#221D1E] placeholder:text-[#665B5D]/50 focus:outline-none"
                  />
                </div>

                <div className="px-4 py-3">
                  <label
                    htmlFor="santa-email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#665B5D]"
                  >
                    College Email
                  </label>
                  <input
                    id="santa-email"
                    type="email"
                    value={campusEmail}
                    onChange={(e) => setCampusEmail(e.target.value)}
                    placeholder="you@christuniversity.in"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#221D1E] placeholder:text-[#665B5D]/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#665B5D]">
                    3 Clues for Your Secret Santa
                  </label>
                  <span className="text-xs font-semibold text-[#C1121F] tabular-nums">
                    {clueTags.length}/3
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SUGGESTED_CLUE_TAGS.map((tag) => {
                    const active = clueTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-[#C1121F] bg-[#C1121F] text-white"
                            : "border-[#F2DCDC] bg-white text-[#221D1E] hover:bg-[#FFF7F7]"
                        }`}
                      >
                        {active ? `✓ ${tag}` : tag}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCustomTag();
                      }
                    }}
                    placeholder="Or type your own clue..."
                    className="flex-1 rounded-xl border border-[#E6C5C7] px-3.5 py-2 text-xs text-[#221D1E] placeholder:text-[#665B5D]/60 focus:border-[#C1121F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addCustomTag}
                    className="rounded-xl border border-[#F2DCDC] bg-[#FFF7F7] px-3.5 py-2 text-xs font-semibold text-[#C1121F] hover:bg-[#FFF0F1]"
                  >
                    Add
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C1121F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Join &amp; Reveal My Match</span>
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#F2DCDC] bg-white shadow-xs">
                <div className="flex items-center justify-between bg-[#C1121F] px-5 py-4 text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                      Your Secret Codename
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold">
                      {existingRegistration?.myCodename}
                    </h3>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#C1121F]">
                    ACTIVE
                  </span>
                </div>

                <div className="space-y-4 p-5 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                        Participant
                      </span>
                      <p className="mt-0.5 font-semibold text-[#221D1E]">
                        {existingRegistration?.fullName}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                        You Are Santa For
                      </span>
                      <p className="mt-0.5 font-bold text-[#C1121F]">
                        {existingRegistration?.assignedGiftee.codename}
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#665B5D]">
                      Your Clues Sent to Your Santa
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {existingRegistration?.clueTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#FFF0F1] px-2.5 py-1 text-xs font-semibold text-[#C1121F]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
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
                      Pass Code
                    </span>
                    <p className="font-display text-lg font-extrabold tabular-nums text-[#C1121F]">
                      {existingRegistration?.participantCode}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(existingRegistration?.participantCode ?? "")
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DCDC] bg-white px-4 py-2 text-xs font-semibold text-[#221D1E] hover:bg-[#FFF0F1] hover:text-[#C1121F]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C1121F]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#665B5D]">
                <button
                  type="button"
                  onClick={() => {
                    onResetRegistration();
                    setView("form");
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#C1121F] hover:underline"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Edit / Reset Pass</span>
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
