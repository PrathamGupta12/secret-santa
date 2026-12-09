"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Gift,
  MessageCircleHeart,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  GIFTEE_AUTO_REPLIES,
  GIFTEE_QUICK_PROMPTS,
  SAMPLE_MATCHES,
  SANTA_AUTO_REPLIES,
  SANTA_QUICK_PROMPTS,
  type ChatMessage,
  type GiftStatus,
  type SecretSantaRegistration,
} from "@/data/eventData";

interface SecretSantaHubProps {
  registration: SecretSantaRegistration | null;
  mySantaMessages: ChatMessage[];
  myGifteeMessages: ChatMessage[];
  giftStatus: GiftStatus;
  onSendMySantaMessage: (text: string) => void;
  onSendMyGifteeMessage: (text: string) => void;
  onUpdateGiftStatus: (status: GiftStatus) => void;
  onResetChats: () => void;
  onOpenRegistration: () => void;
  santaTyping: boolean;
  gifteeTyping: boolean;
}

const GIFT_STATUSES: GiftStatus[] = ["Picking Idea", "Wrapped", "Ready to Gift"];

export function SecretSantaHub({
  registration,
  mySantaMessages,
  myGifteeMessages,
  giftStatus,
  onSendMySantaMessage,
  onSendMyGifteeMessage,
  onUpdateGiftStatus,
  onResetChats,
  onOpenRegistration,
  santaTyping,
  gifteeTyping,
}: SecretSantaHubProps) {
  const [santaInput, setSantaInput] = useState("");
  const [gifteeInput, setGifteeInput] = useState("");

  const santaScrollRef = useRef<HTMLDivElement>(null);
  const gifteeScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    santaScrollRef.current?.scrollTo({
      top: santaScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [mySantaMessages, santaTyping]);

  useEffect(() => {
    gifteeScrollRef.current?.scrollTo({
      top: gifteeScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [myGifteeMessages, gifteeTyping]);

  const activeGiftee = registration?.assignedGiftee ?? SAMPLE_MATCHES[0];
  const myClues = registration?.clueTags ?? [
    "Coffee & Cocoa",
    "Chocolates",
    "Surprise Me",
  ];
  const myCodename = registration?.myCodename ?? "Guest Elf";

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
          {!registration && (
            <button
              type="button"
              onClick={onOpenRegistration}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C1121F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9B0E18]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Join to Save Your Match</span>
            </button>
          )}
          <button
            type="button"
            onClick={onResetChats}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DCDC] bg-white px-3.5 py-2 text-xs font-semibold text-[#665B5D] transition-colors hover:bg-[#FFF7F7] hover:text-[#C1121F]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Chats</span>
          </button>
        </div>
      </div>

      {/* Identity Status Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F2DCDC] bg-[#FFF9F9] px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5">
          <UserCheck className="h-4 w-4 text-[#C1121F]" />
          <span className="text-[#665B5D]">
            Your Secret Name:{" "}
            <strong className="font-bold text-[#221D1E]">{myCodename}</strong>
          </span>
          {registration ? (
            <span className="rounded-full bg-[#C1121F] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
              {registration.participantCode}
            </span>
          ) : (
            <span className="rounded-full border border-[#F2DCDC] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#C1121F]">
              Demo Preview
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-medium text-[#665B5D]">Your shared clues:</span>
          {myClues.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#F2DCDC] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#C1121F]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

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

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DCDC] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#C1121F]">
              <span className="h-2 w-2 rounded-full bg-[#C1121F]" />
              Online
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

            {santaTyping && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#C1121F]">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#C1121F]" />
                <span>Your Secret Santa is typing...</span>
              </div>
            )}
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
          className="flex flex-col overflow-hidden rounded-3xl border border-[#F2DCDC] bg-white"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          {/* Card Header */}
          <div className="border-b border-[#F2DCDC] bg-[#C1121F] px-5 py-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#C1121F] shadow-xs">
                  <Gift className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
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
                    className="rounded-full bg-white/18 px-2.5 py-0.5 text-[11px] font-semibold text-white"
                  >
                    #{clue}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Gift Prep Status Selector */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold text-white/85">
                Your Gift Status:
              </span>
              {GIFT_STATUSES.map((status) => {
                const active = giftStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onUpdateGiftStatus(status)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                      active
                        ? "bg-white text-[#C1121F] shadow-xs"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    {active && <CheckCircle2 className="h-3 w-3" />}
                    <span>{status}</span>
                  </button>
                );
              })}
            </div>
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
                        ? "rounded-br-xs bg-[#221D1E] text-white"
                        : "rounded-bl-xs border border-[#F2DCDC] bg-[#FFF8F8] text-[#221D1E]"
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

            {gifteeTyping && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#C1121F]">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#C1121F]" />
                <span>{activeGiftee.codename} is typing...</span>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="border-t border-[#F2DCDC] bg-[#FFFDFD] px-4 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {GIFTEE_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => onSendMyGifteeMessage(prompt)}
                  className="rounded-full border border-[#F2DCDC] bg-white px-3 py-1 text-[11px] font-medium text-[#221D1E] transition-colors hover:border-[#C1121F]/40 hover:bg-[#FFF0F1] hover:text-[#C1121F]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={submitGiftee}
            className="flex items-center gap-2 border-t border-[#F2DCDC] bg-white p-3.5"
          >
            <input
              type="text"
              value={gifteeInput}
              onChange={(e) => setGifteeInput(e.target.value)}
              placeholder={`Message ${activeGiftee.codename} anonymously as Santa...`}
              aria-label={`Message ${activeGiftee.codename}`}
              className="flex-1 rounded-full border border-[#E6C5C7] bg-[#FFFDFD] px-4 py-2.5 text-sm text-[#221D1E] placeholder:text-[#665B5D]/60 focus:border-[#C1121F] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={`Send message to ${activeGiftee.codename}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C1121F] text-white transition-transform hover:scale-105 hover:bg-[#9B0E18] active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}

export { SANTA_AUTO_REPLIES, GIFTEE_AUTO_REPLIES };
