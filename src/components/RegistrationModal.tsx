"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  RefreshCw,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";
import {
  SCIENCE_CODENAMES,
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

const DEPARTMENTS = [
  "BCA (Bachelor of Computer Applications)",
  "B.Sc Data Science & AI",
  "B.Sc Life Sciences & Biotechnology",
  "B.Sc EMS / CMS",
  "School of Sciences Faculty & Staff",
];

const PREFERRED_CATEGORIES = [
  "Diaries, Pens & Books",
  "Soft Toys & Plushies",
  "Keychains & Desk Toys",
  "Cocoa & Chocolates",
  "Plants, Candles & Cozy",
  "Surprise Me (Any Gift)",
];

const DIETARY_OPTIONS = [
  "No dietary restrictions",
  "Pure Veg & Eggless",
  "No nuts please",
  "Low sugar / Sugar-free",
  "No food / snacks please",
];

function generateParticipantCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `EULIM-26-${randomDigits}`;
}

function pickCodename(name: string): string {
  const hash = Array.from(name).reduce(
    (acc, ch) => acc + ch.charCodeAt(0),
    0
  );
  return SCIENCE_CODENAMES[hash % SCIENCE_CODENAMES.length].codename;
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

  const formKey = existingRegistration
    ? `reg-${existingRegistration.participantCode}`
    : "reg-new";

  return (
    <AnimatePresence>
      {isOpen && (
        <RegistrationDialogBody
          key={formKey}
          onClose={onClose}
          existingRegistration={existingRegistration}
          onSaveRegistration={onSaveRegistration}
          onResetRegistration={onResetRegistration}
        />
      )}
    </AnimatePresence>
  );
}

interface RegistrationDialogBodyProps {
  onClose: () => void;
  existingRegistration: SecretSantaRegistration | null;
  onSaveRegistration: (reg: SecretSantaRegistration) => void;
  onResetRegistration: () => void;
}

function RegistrationDialogBody({
  onClose,
  existingRegistration,
  onSaveRegistration,
  onResetRegistration,
}: RegistrationDialogBodyProps) {
  const [step, setStep] = useState<1 | 2 | 3>(existingRegistration ? 3 : 1);
  const [fullName, setFullName] = useState(existingRegistration?.fullName ?? "");
  const [registerNumber, setRegisterNumber] = useState(
    existingRegistration?.registerNumber ?? ""
  );
  const [department, setDepartment] = useState(
    existingRegistration?.department ?? DEPARTMENTS[0]
  );
  const [campusEmail, setCampusEmail] = useState(
    existingRegistration?.campusEmail ?? ""
  );
  const [preferredCategory, setPreferredCategory] = useState(
    existingRegistration?.preferredCategory ?? PREFERRED_CATEGORIES[0]
  );
  const [dietaryNote, setDietaryNote] = useState(
    existingRegistration?.dietaryNote ?? DIETARY_OPTIONS[0]
  );
  const [clueTags, setClueTags] = useState<string[]>(
    existingRegistration?.clueTags ?? ["Coffee & Cocoa", "Desk Plants"]
  );
  const [customTag, setCustomTag] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleNextStep = () => {
    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!registerNumber.trim() || registerNumber.trim().length < 5) {
      setErrorMsg("Enter a valid CHRIST Register Number (e.g. 2541042).");
      return;
    }
    const normalizedEmail = campusEmail.trim().toLowerCase();
    if (
      !normalizedEmail.includes("@") ||
      !normalizedEmail.endsWith("christuniversity.in")
    ) {
      setErrorMsg(
        "Please use your official @christuniversity.in campus email address."
      );
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const toggleClueTag = (tag: string) => {
    setClueTags((prev) => {
      if (prev.includes(tag)) {
        return prev.filter((t) => t !== tag);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), tag];
      }
      return [...prev, tag];
    });
  };

  const handleAddCustomTag = () => {
    const clean = customTag.trim();
    if (!clean) return;
    if (!clueTags.includes(clean)) {
      setClueTags((prev) =>
        prev.length >= 3 ? [...prev.slice(1), clean] : [...prev, clean]
      );
    }
    setCustomTag("");
  };

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (clueTags.length === 0) {
      setErrorMsg("Pick at least 1 clue tag for your Secret Santa.");
      return;
    }

    const registration: SecretSantaRegistration = {
      fullName: fullName.trim(),
      registerNumber: registerNumber.trim().toUpperCase(),
      department,
      campusEmail: campusEmail.trim().toLowerCase(),
      preferredCategory,
      dietaryNote,
      clueTags: clueTags.slice(0, 3),
      participantCode:
        existingRegistration?.participantCode ?? generateParticipantCode(),
      codename: existingRegistration?.codename ?? pickCodename(fullName.trim()),
      registeredAt: new Date().toISOString(),
    };

    onSaveRegistration(registration);
    setErrorMsg("");
    setStep(3);

    try {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.5 },
        colors: ["#C1121F", "#1B4332", "#C59B27", "#E0F2FE"],
      });
    } catch {
      // Safe no-op
    }
  };

  const handleCopyTicket = async (code: string) => {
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
      aria-labelledby="reg-modal-title"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1B4332]/45 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#EFE6DD] bg-white"
        style={{ boxShadow: "var(--shadow-modal)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE6DD] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C1121F]/10 text-[#C1121F]">
              <Ticket className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="reg-modal-title"
                className="font-display text-base font-bold text-[#1B4332]"
              >
                {step === 3
                  ? "Your Eulim Secret Santa Pass"
                  : "Join Eulim Secret Santa 2026"}
              </h2>
              <p className="text-[11px] font-medium text-[#5C635E]">
                {step === 1 && "Step 1 of 2 • CHRIST Delhi NCR Details"}
                {step === 2 && "Step 2 of 2 • Gift Clues & Preferences"}
                {step === 3 && "Confirmed • Saved in your browser"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C635E] hover:bg-[#F7F3EB] hover:text-[#1B4332]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-[#C1121F]/30 bg-[#C1121F]/8 px-3.5 py-2.5 text-xs font-semibold text-[#C1121F]"
            >
              {errorMsg}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-[#5C635E]">
                Open exclusively to students &amp; faculty of the{" "}
                <strong className="text-[#1B4332]">
                  School of Sciences, CHRIST Delhi NCR
                </strong>
                .
              </p>

              {/* Airbnb Clean Bordered Input Group */}
              <div className="divide-y divide-[#EFE6DD] overflow-hidden rounded-xl border border-[#DFD2C5] bg-white">
                <div className="px-4 py-3">
                  <label
                    htmlFor="reg-fullname"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5C635E]"
                  >
                    Full Name
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#1E2420] placeholder:text-[#5C635E]/50 focus:outline-none"
                  />
                </div>

                <div className="px-4 py-3">
                  <label
                    htmlFor="reg-id"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5C635E]"
                  >
                    CHRIST Register Number / Faculty ID
                  </label>
                  <input
                    id="reg-id"
                    type="text"
                    value={registerNumber}
                    onChange={(e) => setRegisterNumber(e.target.value)}
                    placeholder="e.g. 2541042"
                    className="mt-1 w-full bg-transparent text-sm font-medium uppercase tabular-nums text-[#1E2420] placeholder:normal-case placeholder:text-[#5C635E]/50 focus:outline-none"
                  />
                </div>

                <div className="px-4 py-3">
                  <label
                    htmlFor="reg-dept"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5C635E]"
                  >
                    Department / Wing
                  </label>
                  <select
                    id="reg-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#1E2420] focus:outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="px-4 py-3">
                  <label
                    htmlFor="reg-email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5C635E]"
                  >
                    Campus Email (@christuniversity.in)
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={campusEmail}
                    onChange={(e) => setCampusEmail(e.target.value)}
                    placeholder="aarav.sharma@bcah.christuniversity.in"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#1E2420] placeholder:text-[#5C635E]/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                >
                  <span>Continue to Preferences</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmitRegistration} className="space-y-5">
              <div className="divide-y divide-[#EFE6DD] overflow-hidden rounded-xl border border-[#DFD2C5] bg-white">
                <div className="px-4 py-3">
                  <label
                    htmlFor="reg-pref-cat"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5C635E]"
                  >
                    Preferred Gift Category
                  </label>
                  <select
                    id="reg-pref-cat"
                    value={preferredCategory}
                    onChange={(e) => setPreferredCategory(e.target.value)}
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#1E2420] focus:outline-none"
                  >
                    {PREFERRED_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="px-4 py-3">
                  <label
                    htmlFor="reg-dietary"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5C635E]"
                  >
                    Dietary Notes (For Snacks &amp; Cocoa)
                  </label>
                  <select
                    id="reg-dietary"
                    value={dietaryNote}
                    onChange={(e) => setDietaryNote(e.target.value)}
                    className="mt-1 w-full bg-transparent text-sm font-medium text-[#1E2420] focus:outline-none"
                  >
                    {DIETARY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 3 Clue Tags Picker */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5C635E]">
                    Pick 3 Subtle Clue Tags for Your Santa
                  </label>
                  <span className="text-xs font-semibold text-[#1B4332] tabular-nums">
                    {clueTags.length}/3 selected
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SUGGESTED_CLUE_TAGS.map((tag) => {
                    const selected = clueTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleClueTag(tag)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                          selected
                            ? "border-[#1B4332] bg-[#1B4332] text-white"
                            : "border-[#EFE6DD] bg-[#FFFDF9] text-[#1E2420] hover:bg-[#F7F3EB]"
                        }`}
                      >
                        {selected ? `✓ ${tag}` : tag}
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
                        handleAddCustomTag();
                      }
                    }}
                    placeholder="Add custom clue tag (e.g. Raspberry Pi)..."
                    className="flex-1 rounded-xl border border-[#DFD2C5] px-3.5 py-2 text-xs text-[#1E2420] placeholder:text-[#5C635E]/60 focus:border-[#1B4332] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomTag}
                    className="rounded-xl border border-[#EFE6DD] bg-[#F7F3EB] px-3.5 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#EFE6DD]"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setStep(1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-[#5C635E] hover:bg-[#F7F3EB] hover:text-[#1B4332]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Get My Secret Santa Pass</span>
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            /* Instant Digital Secret Santa Pass */
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#1B4332]/20 bg-[#FFFDF9] shadow-sm">
                {/* Ticket Header Band */}
                <div className="flex items-center justify-between bg-[#1B4332] px-5 py-4 text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#E0F2FE]">
                      Eulim Secret Santa Pass
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold">
                      {existingRegistration?.codename ?? pickCodename(fullName)}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#C1121F] px-3 py-1 text-xs font-bold tracking-wide text-white">
                    CONFIRMED
                  </span>
                </div>

                {/* Ticket Details */}
                <div className="grid grid-cols-2 gap-4 p-5 text-sm">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Participant
                    </span>
                    <p className="mt-0.5 font-semibold text-[#1E2420]">
                      {existingRegistration?.fullName ?? fullName}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Register No.
                    </span>
                    <p className="mt-0.5 font-semibold tabular-nums text-[#1E2420]">
                      {existingRegistration?.registerNumber ?? registerNumber}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Wing &amp; Campus
                    </span>
                    <p className="mt-0.5 font-medium text-[#1E2420]">
                      {existingRegistration?.department ?? department} • CHRIST
                      Delhi NCR
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Gift Preference
                    </span>
                    <p className="mt-0.5 font-medium text-[#1E2420]">
                      {existingRegistration?.preferredCategory ??
                        preferredCategory}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Dietary Note
                    </span>
                    <p className="mt-0.5 font-medium text-[#1E2420]">
                      {existingRegistration?.dietaryNote ?? dietaryNote}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Your 3 Santa Clue Tags
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {(existingRegistration?.clueTags ?? clueTags).map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#F7F3EB] px-2.5 py-1 text-xs font-semibold text-[#1B4332]"
                          >
                            #{tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Perforated Ticket Cutout Divider */}
                <div className="relative flex items-center px-5">
                  <div className="h-5 w-5 -translate-x-7 rounded-full border border-[#1B4332]/20 bg-white" />
                  <div className="flex-1 border-t-2 border-dashed border-[#DFD2C5]" />
                  <div className="h-5 w-5 translate-x-7 rounded-full border border-[#1B4332]/20 bg-white" />
                </div>

                {/* Ticket Code Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C635E]">
                      Unique Draw Code
                    </span>
                    <p className="font-display text-lg font-extrabold tracking-wide tabular-nums text-[#C1121F]">
                      {existingRegistration?.participantCode ?? "EULIM-26-2026"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyTicket(
                        existingRegistration?.participantCode ?? "EULIM-26-2026"
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE6DD] bg-white px-4 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#F7F3EB]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1B4332]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Ticket Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C635E]">
                <span>
                  Present this pass at Block A Science Atrium (Dec 14–16).
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetRegistration();
                    setStep(1);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#C1121F] hover:underline"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Edit / New Registration</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
