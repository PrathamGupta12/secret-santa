"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  GIFTEE_AUTO_REPLIES,
  INITIAL_MY_GIFTEE_CHAT,
  INITIAL_MY_SANTA_CHAT,
  SANTA_AUTO_REPLIES,
  VERIFICATION_ERROR_MESSAGE,
  type ChatMessage,
  type DrawStats,
  type GiftStatus,
  type VerifiedSantaSession,
} from "@/data/eventData";
import { DecorativeRules } from "./DecorativeRules";
import { Footer } from "./Footer";
import { HeroDrawSimulator } from "./HeroDrawSimulator";
import { Navbar } from "./Navbar";
import { RegistrationModal } from "./RegistrationModal";
import { SecretSantaHub } from "./SecretSantaHub";
import { SnowfallOverlay } from "./SnowfallOverlay";

const SESSION_CACHE_KEY = "eulim-santa-session-v3";
const DRAW_STATS_CACHE_KEY = "eulim-santa-draw-stats-v1";
const DEMO_SANTA_CHAT_KEY = "eulim-demo-santa-chat-v2";
const DEMO_GIFTEE_CHAT_KEY = "eulim-demo-giftee-chat-v2";
const DEMO_GIFT_STATUS_KEY = "eulim-demo-giftee-status-v2";
const SNOW_KEY = "eulim-snow-v2";
const LOCAL_STORAGE_EVENT = "eulim-local-storage-change";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_STORAGE_EVENT, callback);
  };
}

function readStorageRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorageRaw(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
    window.dispatchEvent(new Event(LOCAL_STORAGE_EVENT));
  } catch {
    // Safe no-op
  }
}

function useStoredString(key: string, serverDefault: string | null) {
  return useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(key),
    () => serverDefault
  );
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function SecretSantaApp() {
  const sessionRaw = useStoredString(SESSION_CACHE_KEY, null);
  const drawStatsRaw = useStoredString(DRAW_STATS_CACHE_KEY, null);
  const demoSantaChatRaw = useStoredString(DEMO_SANTA_CHAT_KEY, null);
  const demoGifteeChatRaw = useStoredString(DEMO_GIFTEE_CHAT_KEY, null);
  const demoGiftStatusRaw = useStoredString(DEMO_GIFT_STATUS_KEY, "Picking Idea");
  const snowRaw = useStoredString(SNOW_KEY, "true");

  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [santaTyping, setSantaTyping] = useState(false);
  const [gifteeTyping, setGifteeTyping] = useState(false);

  const drawStats = useMemo<DrawStats>(() => {
    if (!drawStatsRaw) return { total: 24, drawn: 0, remaining: 24 };
    try {
      const parsed = JSON.parse(drawStatsRaw) as DrawStats;
      if (typeof parsed?.total === "number" && typeof parsed?.drawn === "number") {
        return parsed;
      }
    } catch {
      // Fallback below
    }
    return { total: 24, drawn: 0, remaining: 24 };
  }, [drawStatsRaw]);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const session = useMemo<VerifiedSantaSession | null>(() => {
    if (!sessionRaw) return null;
    try {
      const parsed = JSON.parse(sessionRaw) as VerifiedSantaSession;
      return parsed && parsed.regNo && parsed.assignedGiftee ? parsed : null;
    } catch {
      return null;
    }
  }, [sessionRaw]);

  const persistSessionCache = useCallback((nextSession: VerifiedSantaSession | null) => {
    writeStorageRaw(
      SESSION_CACHE_KEY,
      nextSession ? JSON.stringify(nextSession) : null
    );
  }, []);

  const syncSessionFromServer = useCallback(async () => {
    try {
      const res = await fetch("/api/santa/session", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        authenticated: boolean;
        session: VerifiedSantaSession | null;
        drawStats?: DrawStats;
      };
      if (data.drawStats) {
        writeStorageRaw(DRAW_STATS_CACHE_KEY, JSON.stringify(data.drawStats));
      }
      if (data.authenticated && data.session) {
        persistSessionCache(data.session);
      } else if (!data.authenticated) {
        // Only clear cache if server explicitly reports unauthenticated AND cookie isn't present;
        // wait: if browser had localStorage session from a prior login without cookie, try auto-relogin?
        // Actually signed cookie persists across refreshes; if user cleared cookies or logged out, sync cleanly.
        const currentRaw = readStorageRaw(SESSION_CACHE_KEY);
        if (currentRaw) {
          try {
            const cached = JSON.parse(currentRaw) as VerifiedSantaSession;
            if (cached?.firstName && cached?.regNo) {
              const relogin = await fetch("/api/santa/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  firstName: cached.firstName,
                  regNo: cached.regNo,
                }),
              });
              if (relogin.ok) {
                const reloginData = (await relogin.json()) as {
                  session: VerifiedSantaSession;
                };
                persistSessionCache(reloginData.session);
                return;
              }
            }
          } catch {
            // Fall through to clear invalid cache
          }
          persistSessionCache(null);
        }
      }
    } catch {
      // Offline / transient error: keep existing cached session
    }
  }, [persistSessionCache]);

  // Hydrate authoritative session from backend cookie/state on mount and poll gently while logged in
  useEffect(() => {
    void syncSessionFromServer();
  }, [syncSessionFromServer]);

  useEffect(() => {
    if (!session) return;
    const pollId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void syncSessionFromServer();
      }
    }, 6000);
    return () => window.clearInterval(pollId);
  }, [session, syncSessionFromServer]);

  const demoSantaMessages = useMemo<ChatMessage[]>(() => {
    if (!demoSantaChatRaw) return INITIAL_MY_SANTA_CHAT;
    try {
      const parsed = JSON.parse(demoSantaChatRaw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : INITIAL_MY_SANTA_CHAT;
    } catch {
      return INITIAL_MY_SANTA_CHAT;
    }
  }, [demoSantaChatRaw]);

  const demoGifteeMessages = useMemo<ChatMessage[]>(() => {
    if (!demoGifteeChatRaw) return INITIAL_MY_GIFTEE_CHAT;
    try {
      const parsed = JSON.parse(demoGifteeChatRaw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : INITIAL_MY_GIFTEE_CHAT;
    } catch {
      return INITIAL_MY_GIFTEE_CHAT;
    }
  }, [demoGifteeChatRaw]);

  const demoGiftStatus: GiftStatus =
    demoGiftStatusRaw === "Wrapped" || demoGiftStatusRaw === "Ready to Gift"
      ? demoGiftStatusRaw
      : "Picking Idea";

  const activeSantaMessages = session
    ? session.mySantaMessages
    : demoSantaMessages;
  const activeGifteeMessages = session
    ? session.myGifteeMessages
    : demoGifteeMessages;
  const activeGiftStatus = session ? session.giftStatus : demoGiftStatus;

  const snowEnabled = snowRaw === null ? true : snowRaw === "true";

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleVerifyLogin = async (
    firstName: string,
    regNo: string
  ): Promise<
    { ok: true; session: VerifiedSantaSession } | { ok: false; error: string }
  > => {
    try {
      const res = await fetch("/api/santa/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, regNo }),
      });
      const data = (await res.json()) as {
        session?: VerifiedSantaSession;
        error?: string;
      };
      if (!res.ok || !data.session) {
        return {
          ok: false,
          error: data.error || VERIFICATION_ERROR_MESSAGE,
        };
      }
      persistSessionCache(data.session);
      return { ok: true, session: data.session };
    } catch {
      return {
        ok: false,
        error: "Could not reach verification server. Please try again.",
      };
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/santa/logout", { method: "POST" });
    } catch {
      // Safe no-op
    }
    persistSessionCache(null);
  };

  const handleSaveCluesOnce = async (
    clueTags: string[],
    bioHint: string
  ): Promise<{ ok: true } | { ok: false; error: string }> => {
    try {
      const res = await fetch("/api/santa/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clueTags, bioHint }),
      });
      const data = (await res.json()) as {
        session?: VerifiedSantaSession;
        error?: string;
      };
      if (!res.ok || !data.session) {
        return { ok: false, error: data.error || "Could not save clues." };
      }
      persistSessionCache(data.session);
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error while saving clues." };
    }
  };

  const handleMarkDrawn = useCallback(async () => {
    if (!session || session.hasDrawn) return;
    const optimisticStats: DrawStats = {
      total: drawStats.total,
      drawn: Math.min(drawStats.total, (session.drawStats?.drawn ?? drawStats.drawn) + 1),
      remaining: Math.max(0, (session.drawStats?.remaining ?? drawStats.remaining) - 1),
    };
    writeStorageRaw(DRAW_STATS_CACHE_KEY, JSON.stringify(optimisticStats));
    persistSessionCache({
      ...session,
      hasDrawn: true,
      hasRevealed: true,
      drawStats: optimisticStats,
    });
    try {
      const res = await fetch("/api/santa/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hasDrawn: true, hasRevealed: true }),
      });
      if (res.ok) {
        const data = (await res.json()) as { session: VerifiedSantaSession };
        if (data.session.drawStats) {
          writeStorageRaw(
            DRAW_STATS_CACHE_KEY,
            JSON.stringify(data.session.drawStats)
          );
        }
        persistSessionCache(data.session);
      }
    } catch {
      // Optimistic localStorage cache still keeps hasDrawn = true
    }
  }, [session, drawStats, persistSessionCache]);

  const handleUpdateGiftStatus = async (status: GiftStatus) => {
    if (!session) {
      writeStorageRaw(DEMO_GIFT_STATUS_KEY, status);
      return;
    }

    // Optimistic update
    persistSessionCache({ ...session, giftStatus: status });
    try {
      const res = await fetch("/api/santa/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ giftStatus: status }),
      });
      if (res.ok) {
        const data = (await res.json()) as { session: VerifiedSantaSession };
        persistSessionCache(data.session);
      }
    } catch {
      // Keep optimistic state if offline briefly
    }
  };

  const handleSendMySantaMessage = async (text: string) => {
    if (session) {
      try {
        const res = await fetch("/api/santa/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ channel: "to-santa", text }),
        });
        if (res.ok) {
          const data = (await res.json()) as { session: VerifiedSantaSession };
          persistSessionCache(data.session);
        }
      } catch {
        // Safe no-op
      }
      return;
    }

    const outgoing: ChatMessage = {
      id: `me-santa-${Date.now()}`,
      sender: "me",
      text,
      timestamp: formatTime(),
    };
    const updated = [...demoSantaMessages, outgoing];
    writeStorageRaw(DEMO_SANTA_CHAT_KEY, JSON.stringify(updated));

    setSantaTyping(true);
    const replyIndex = updated.filter((m) => m.sender === "me").length - 1;
    const timerId = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `them-santa-${Date.now()}`,
        sender: "them",
        text: SANTA_AUTO_REPLIES[replyIndex % SANTA_AUTO_REPLIES.length],
        timestamp: formatTime(),
      };
      const latestRaw = readStorageRaw(DEMO_SANTA_CHAT_KEY);
      const latest = latestRaw
        ? (JSON.parse(latestRaw) as ChatMessage[])
        : updated;
      writeStorageRaw(DEMO_SANTA_CHAT_KEY, JSON.stringify([...latest, reply]));
      setSantaTyping(false);
    }, 850);
    timersRef.current.push(timerId);
  };

  const handleSendMyGifteeMessage = async (text: string) => {
    if (session) {
      try {
        const res = await fetch("/api/santa/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ channel: "to-giftee", text }),
        });
        if (res.ok) {
          const data = (await res.json()) as { session: VerifiedSantaSession };
          persistSessionCache(data.session);
        }
      } catch {
        // Safe no-op
      }
      return;
    }

    const outgoing: ChatMessage = {
      id: `me-giftee-${Date.now()}`,
      sender: "me",
      text,
      timestamp: formatTime(),
    };
    const updated = [...demoGifteeMessages, outgoing];
    writeStorageRaw(DEMO_GIFTEE_CHAT_KEY, JSON.stringify(updated));

    setGifteeTyping(true);
    const replyIndex = updated.filter((m) => m.sender === "me").length - 1;
    const timerId = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `them-giftee-${Date.now()}`,
        sender: "them",
        text: GIFTEE_AUTO_REPLIES[replyIndex % GIFTEE_AUTO_REPLIES.length],
        timestamp: formatTime(),
      };
      const latestRaw = readStorageRaw(DEMO_GIFTEE_CHAT_KEY);
      const latest = latestRaw
        ? (JSON.parse(latestRaw) as ChatMessage[])
        : updated;
      writeStorageRaw(DEMO_GIFTEE_CHAT_KEY, JSON.stringify([...latest, reply]));
      setGifteeTyping(false);
    }, 850);
    timersRef.current.push(timerId);
  };

  const handleResetDemoChats = () => {
    writeStorageRaw(DEMO_SANTA_CHAT_KEY, null);
    writeStorageRaw(DEMO_GIFTEE_CHAT_KEY, null);
    setSantaTyping(false);
    setGifteeTyping(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SnowfallOverlay enabled={snowEnabled} />

      <Navbar
        onOpenRegistration={() => setIsVerificationOpen(true)}
        isRegistered={Boolean(session)}
        participantCode={session?.regNo}
        snowEnabled={snowEnabled}
        onToggleSnow={() => writeStorageRaw(SNOW_KEY, String(!snowEnabled))}
        onJumpTo={jumpTo}
      />

      <main className="flex-1">
        <HeroDrawSimulator
          session={session}
          drawStats={session?.drawStats ?? drawStats}
          onOpenVerification={() => setIsVerificationOpen(true)}
          onJumpToChat={() => jumpTo("santa-hub")}
        />

        <SecretSantaHub
          session={session}
          drawStats={session?.drawStats ?? drawStats}
          mySantaMessages={activeSantaMessages}
          myGifteeMessages={activeGifteeMessages}
          giftStatus={activeGiftStatus}
          onSendMySantaMessage={handleSendMySantaMessage}
          onSendMyGifteeMessage={handleSendMyGifteeMessage}
          onUpdateGiftStatus={handleUpdateGiftStatus}
          onSaveCluesOnce={handleSaveCluesOnce}
          onResetDemoChats={handleResetDemoChats}
          onOpenVerification={() => setIsVerificationOpen(true)}
          santaTyping={santaTyping}
          gifteeTyping={gifteeTyping}
        />

        <DecorativeRules
          onOpenRegistration={() => setIsVerificationOpen(true)}
        />
      </main>

      <Footer
        onOpenRegistration={() => setIsVerificationOpen(true)}
        onJumpTo={jumpTo}
      />

      <RegistrationModal
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
        session={session}
        drawStats={session?.drawStats ?? drawStats}
        onVerifyLogin={handleVerifyLogin}
        onMarkDrawn={handleMarkDrawn}
        onLogout={handleLogout}
      />
    </div>
  );
}
