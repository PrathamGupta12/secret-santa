"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Gift,
  Lock,
  MessageCircleHeart,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserPlus,
} from "lucide-react";
import {
  GIFTEE_QUICK_PROMPTS,
  SANTA_QUICK_PROMPTS,
  SUGGESTED_CLUE_TAGS,
  type ChatMessage,
  type DrawStats,
  type GiftStatus,
  type VerifiedSantaSession,
} from "@/data/eventData";
import { DrawProgressBadge } from "./DrawProgressBadge";
import type { EntryMode } from "./RegistrationModal";

interface SecretSantaHubProps {
  session: VerifiedSantaSession | null;
  drawStats: DrawStats;
  mySantaMessages: ChatMessage[];
  myGifteeMessages: ChatMessage[];
  giftStatus: GiftStatus;
  onSendMySantaMessage: (text: string) => void;
  onSendMyGifteeMessage: (text: string) => void;
  onUpdateGiftStatus: (status: GiftStatus) => void;
  onSaveCluesOnce: (
    clueTags: string[],
    bioHint: string
  ) => Promise<{ ok: true } | { ok: false; error: string }>;
  onOpenEntry: (mode: EntryMode) => void;
}

const GIFT_STATUSES: GiftStatus[] = ["Picking Idea", "Wrapped", "Ready to Gift"];

export function SecretSantaHub({
  session,
  drawStats,
  mySantaMessages,
  myGifteeMessages,
  giftStatus,
  onSendMySantaMessage,
  onSendMyGifteeMessage,
  onUpdateGiftStatus,
  onSaveCluesOnce,
  onOpenEntry,
}: SecretSantaHubProps) {
  const [santaInput, setSantaInput] = useState("");
  const [gifteeInput, setGifteeInput] = useState("");

  // One-time clue & bio/hint builder state for verified students
  const [draftTags, setDraftTags] = useState<string[]>([
    "Coffee & Cocoa",
    "Chocolates",
    "Surprise Me",
  ]);
  const [customTag, setCustomTag] = useState("");
  const [draftBio, setDraftBio] = useState("");
  const [clueError, setClueError] = useState("");
  const [savingClues, setSavingClues] = useState(false);

  const santaScrollRef = useRef<HTMLDivElement>(null);
  const gifteeScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    santaScrollRef.current?.scrollTo({
      top: santaScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [mySantaMessages]);

  useEffect(() => {
    gifteeScrollRef.current?.scrollTo({
      top: gifteeScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [myGifteeMessages]);

  const toggleDraftTag = (tag: string) => {
    setDraftTags((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag);
      if (prev.length >= 3) return [...prev.slice(1), tag];
      return [...prev, tag];
    });
  };

  const addCustomDraftTag = () => {
    const clean = customTag.trim();
    if (!clean) return;
    if (!draftTags.includes(clean)) {
      setDraftTags((prev) =>
        prev.length >= 3 ? [...prev.slice(1), clean] : [...prev, clean]
      );
    }
    setCustomTag("");
  };

  const handleSaveClues = async (e: React.FormEvent) => {
    e.preventDefault();
    if (draftTags.length === 0) {
      setClueError("Pick at least 1 clue tag (up to 3).");
      return;
    }
    setSavingClues(true);
    setClueError("");
    const res = await onSaveCluesOnce(draftTags, draftBio);
    setSavingClues(false);
    if (!res.ok) {
      setClueError(res.error);
    }
  };

  const submitSanta = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = santaInput.trim();
    if (!clean) return;
    onSendMySantaMessage(clean);
    setSantaInput("");
  };

  const submitGiftee = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = gifteeInput.trim();
    if (!clean) return;
    onSendMyGifteeMessage(clean);
    setGifteeInput("");
  };

  // Locked state before verifying and completing the 1-time draw
  if (!session || !session.hasDrawn) {
    return (
      <section
        id="santa-hub"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8"
      >
        <div
          className="overflow-hidden rounded-3xl border border-[#F2DCDC] bg-white p-6 sm:p-8"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#F2DCDC] pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DCDC] bg-[#FFF0F1] px-3 py-1 text-xs font-semibold text-[#C1121F]">
                <Lock className="h-3.5 w-3.5" />
                Anonymous Secret Santa Lounge
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#221D1E] sm:text-3xl">
                Private Two-Way Santa Chats
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#665B5D]">
                {session
                  ? `Hi ${session.firstName}! Complete your one-time Mystery Draw first to reveal your Secret Santee and unlock both private chats.`
                  : "Sign in or register for your first-time draw above to unlock real-time anonymous chats with both your Secret Santa and your assigned Secret Santee."}
              </p>
            </div>
            <DrawProgressBadge stats={drawStats} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#F2DCDC] bg-[#FFFDFD] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C1121F] text-lg text-white">
                  🎅
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#221D1E]">
                    Chat with Your Secret Santa
                  </h3>
                  <p className="text-xs text-[#665B5D]">
                    Share 3 gift clues, drop hints, and tease riddles safely
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-[#FBFDFC] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-800 text-white">
                  <Gift className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#221D1E]">
                    Chat with Your Secret Santee
                  </h3>
                  <p className="text-xs text-[#665B5D]">
                    View their clues, ask preferences, and track your gift prep
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {session ? (
              <button
                type="button"
                onClick={() => onOpenEntry("register")}
                className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Complete My Mystery Draw</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenEntry("register")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C1121F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9B0E18]"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>First-Time Draw (Register)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEntry("login")}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-6 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Returning Login</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  const activeGiftee = {
    codename: session.assignedGiftee.codename,
    clues: session.assignedGiftee.clues,
    bioHint: session.assignedGiftee.bioHint,
  };

  const myClues =
    session.cluesLocked && session.clueTags.length > 0
      ? session.clueTags
      : [];

  return (
    <section
      id="santa-hub"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DCDC] bg-[#FFF0F1] px-3 py-1 text-xs font-semibold text-[#C1121F]">
            <MessageCircleHeart className="h-3.5 w-3.5" />
            Anonymous Secret Santa Lounge
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#221D1E] sm:text-3xl">
            Talk to Your Santa &amp; Your Match
          </h2>
          <p className="mt-1 text-sm text-[#665B5D]">
            Chat safely using codenames — drop hints for the person gifting you,
            and message the friend you&apos;re surprising.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DrawProgressBadge stats={drawStats} />
        </div>
      </div>

      {/* Identity Status Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-[#FBFDFC] px-5 py-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <UserCheck className="h-4 w-4 text-emerald-700" />
          <span className="text-[#665B5D]">
            Your Secret Name:{" "}
            <strong className="font-bold text-[#221D1E]">
              {session.myCodename}
            </strong>
          </span>
          <span className="rounded-full bg-[#C1121F] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
            {session.regNo}
          </span>
          <span className="text-[#665B5D]">({session.fullName})</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-medium text-[#665B5D]">Your shared clues:</span>
          {!session.cluesLocked ? (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
              Set your 3 clues below
            </span>
          ) : (
            myClues.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
              >
                #{tag}
              </span>
            ))
          )}
        </div>
      </div>

      {/* One-Time Clue Tags & Bio/Hint Setup for Logged-In Students */}
      {!session.cluesLocked && (
        <form
          onSubmit={handleSaveClues}
          className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50/45 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" />
                One-Time Setup for Your Secret Santa
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#221D1E]">
                Share Your 3 Clue Tags &amp; Bio/Hint
              </h3>
              <p className="mt-0.5 text-xs text-[#665B5D]">
                Save these once so your assigned Secret Santa can see your clues
                in their match card and chat panel.
              </p>
            </div>
            <span className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-bold text-emerald-800 tabular-nums">
              {draftTags.length}/3 selected
            </span>
          </div>

          {clueError && (
            <p className="mt-3 rounded-xl border border-[#C1121F]/30 bg-[#FFF0F1] px-3 py-2 text-xs font-semibold text-[#C1121F]">
              {clueError}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTED_CLUE_TAGS.map((tag) => {
              const active = draftTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleDraftTag(tag)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "border-emerald-800 bg-emerald-800 text-white"
                      : "border-emerald-200 bg-white text-[#221D1E] hover:bg-emerald-50"
                  }`}
                >
                  {active ? `✓ ${tag}` : tag}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="flex gap-2 sm:col-span-5">
              <input
                type="text"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomDraftTag();
                  }
                }}
                placeholder="Add custom clue tag..."
                className="flex-1 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs text-[#221D1E] placeholder:text-[#665B5D]/60 focus:border-emerald-700 focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomDraftTag}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </div>

            <div className="sm:col-span-7">
              <input
                type="text"
                maxLength={180}
                value={draftBio}
                onChange={(e) => setDraftBio(e.target.value)}
                placeholder="Optional bio/hint for your Secret Santa (e.g. Love dark chocolate & desk plants!)"
                className="w-full rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs text-[#221D1E] placeholder:text-[#665B5D]/60 focus:border-emerald-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={savingClues}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-green-900 disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {savingClues
                  ? "Saving Clues..."
                  : "Save Clues & Bio Once for My Santa"}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* Two-Column Core Interactive Chat Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* LEFT CARD: Talk to Your Secret Santa */}
        <article
          className="flex flex-col overflow-hidden rounded-3xl border border-[#F2DCDC] bg-white"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-[#F2DCDC] bg-[#FFF5F5] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C1121F] text-lg text-white shadow-xs">
                🎅
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#221D1E]">
                  Your Secret Santa
                </h3>
                <p className="text-xs font-medium text-[#C1121F]">
                  Anonymous • Gifting you this Christmas
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Live
            </span>
          </div>

          {/* Chat Feed */}
          <div
            ref={santaScrollRef}
            className="flex h-72 flex-col gap-3 overflow-y-auto bg-white p-5"
          >
            {mySantaMessages.map((msg) => {
              const isMe = msg.sender === "me";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isMe ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      isMe
                        ? "rounded-br-xs bg-[#C1121F] text-white"
                        : "rounded-bl-xs border border-[#F2DCDC] bg-[#FFF8F8] text-[#221D1E]"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[10px] font-medium text-[#665B5D]">
                    {isMe ? "You" : "Your Secret Santa"} • {msg.timestamp}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quick Prompt Chips */}
          <div className="border-t border-[#F2DCDC] bg-[#FFFDFD] px-4 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {SANTA_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => onSendMySantaMessage(prompt)}
                  className="rounded-full border border-[#F2DCDC] bg-white px-3 py-1 text-[11px] font-medium text-[#221D1E] transition-colors hover:border-[#C1121F]/40 hover:bg-[#FFF0F1] hover:text-[#C1121F]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={submitSanta}
            className="flex items-center gap-2 border-t border-[#F2DCDC] bg-white p-3.5"
          >
            <input
              type="text"
              value={santaInput}
              onChange={(e) => setSantaInput(e.target.value)}
              placeholder="Send a hint or message to your Secret Santa..."
              aria-label="Message your Secret Santa"
              className="flex-1 rounded-full border border-[#E6C5C7] bg-[#FFFDFD] px-4 py-2.5 text-sm text-[#221D1E] placeholder:text-[#665B5D]/60 focus:border-[#C1121F] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message to your Secret Santa"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C1121F] text-white transition-transform hover:scale-105 hover:bg-[#9B0E18] active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </article>

        {/* RIGHT CARD: Talk to Your Giftee (The Person Whose Secret Santa You Are) */}
        <article
          className="flex flex-col overflow-hidden rounded-3xl border border-emerald-200 bg-white"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          {/* Card Header */}
          <div className="border-b border-emerald-200 bg-emerald-800 px-5 py-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-emerald-800 shadow-xs">
                  <Gift className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-100">
                    You Are Secret Santa For
                  </p>
                  <h3 className="font-display text-lg font-bold">
                    {activeGiftee.codename}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {activeGiftee.clues.map((clue) => (
                  <span
                    key={clue}
                    className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
                  >
                    #{clue}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Gift Prep Status Selector */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold text-emerald-100">
                Your Gift Status:
              </span>
              {GIFT_STATUSES.map((status) => {
                const active = giftStatus === status;
                const isGreenStage =
                  status === "Wrapped" || status === "Ready to Gift";
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onUpdateGiftStatus(status)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                      active
                        ? isGreenStage
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800 shadow-xs"
                          : "border-white bg-white text-[#C1121F] shadow-xs"
                        : isGreenStage
                          ? "border-white/20 bg-white/15 text-white hover:border-emerald-200/60 hover:bg-green-900/60"
                          : "border-transparent bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    {active &&
                      (isGreenStage ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      ))}
                    <span>{status}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recipient Clue Hint Banner (visible to their Secret Santa) */}
          <div className="border-b border-emerald-100 bg-emerald-50/45 px-5 py-2.5 text-xs text-emerald-900">
            <span className="font-semibold">Giftee Hint: </span>
            <span className="text-[#665B5D]">{activeGiftee.bioHint}</span>
          </div>

          {/* Chat Feed */}
          <div
            ref={gifteeScrollRef}
            className="flex h-[242px] flex-col gap-3 overflow-y-auto bg-white p-5"
          >
            {myGifteeMessages.map((msg) => {
              const isMe = msg.sender === "me";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isMe ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      isMe
                        ? "rounded-br-xs bg-emerald-800 text-white"
                        : "rounded-bl-xs border border-emerald-200/75 bg-emerald-50/45 text-[#221D1E]"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[10px] font-medium text-[#665B5D]">
                    {isMe ? "You (as Santa)" : activeGiftee.codename} •{" "}
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quick Prompt Chips */}
          <div className="border-t border-emerald-100 bg-[#FBFDFC] px-4 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {GIFTEE_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => onSendMyGifteeMessage(prompt)}
                  className="rounded-full border border-emerald-200/80 bg-white px-3 py-1 text-[11px] font-medium text-[#221D1E] transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={submitGiftee}
            className="flex items-center gap-2 border-t border-emerald-100 bg-white p-3.5"
          >
            <input
              type="text"
              value={gifteeInput}
              onChange={(e) => setGifteeInput(e.target.value)}
              placeholder={`Message ${activeGiftee.codename} anonymously as Santa...`}
              aria-label={`Message ${activeGiftee.codename}`}
              className="flex-1 rounded-full border border-emerald-200 bg-[#FBFDFC] px-4 py-2.5 text-sm text-[#221D1E] placeholder:text-[#665B5D]/60 focus:border-emerald-700 focus:outline-none"
            />
            <button
              type="submit"
              aria-label={`Send message to ${activeGiftee.codename}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white transition-transform hover:scale-105 hover:bg-green-900 active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}
