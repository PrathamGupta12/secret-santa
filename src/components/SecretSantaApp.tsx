"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  VERIFICATION_ERROR_MESSAGE,
  type DrawStats,
  type GiftStatus,
  type VerifiedSantaSession,
} from "@/data/eventData";
import { DecorativeRules } from "./DecorativeRules";
import { Footer } from "./Footer";
import { HeroDrawSimulator } from "./HeroDrawSimulator";
import { Navbar } from "./Navbar";
import { RegistrationModal, type EntryMode } from "./RegistrationModal";
import { SecretSantaHub } from "./SecretSantaHub";
import { SnowfallOverlay } from "./SnowfallOverlay";

const SESSION_CACHE_KEY = "eulim-santa-session-v3";
const DRAW_STATS_CACHE_KEY = "eulim-santa-draw-stats-v1";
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

export function SecretSantaApp() {
  const sessionRaw = useStoredString(SESSION_CACHE_KEY, null);
  const drawStatsRaw = useStoredString(DRAW_STATS_CACHE_KEY, null);
  const snowRaw = useStoredString(SNOW_KEY, "true");

  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [entryMode, setEntryMode] = useState<EntryMode>("register");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showNotice = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  }, []);

  const openEntryModal = useCallback((mode: EntryMode) => {
    setEntryMode(mode);
    setIsVerificationOpen(true);
  }, []);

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

  const session = useMemo<VerifiedSantaSession | null>(() => {
    if (!sessionRaw) return null;
    try {
      const parsed = JSON.parse(sessionRaw) as VerifiedSantaSession;
      return parsed && parsed.regNo && parsed.assignedGiftee ? parsed : null;
    } catch {
      return null;
    }
  }, [sessionRaw]);

  const persistSessionCache = useCallback(
    (nextSession: VerifiedSantaSession | null) => {
      writeStorageRaw(
        SESSION_CACHE_KEY,
        nextSession ? JSON.stringify(nextSession) : null
      );
    },
    []
  );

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
      if (data.session.drawStats) {
        writeStorageRaw(
          DRAW_STATS_CACHE_KEY,
          JSON.stringify(data.session.drawStats)
        );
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
    setIsVerificationOpen(false);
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

  const handleMarkDrawn = useCallback(async (): Promise<VerifiedSantaSession | null> => {
    if (!session) return null;
    if (session.hasDrawn) return session;
    try {
      const res = await fetch("/api/santa/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hasDrawn: true, hasRevealed: true }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { session: VerifiedSantaSession };
      if (data.session.drawStats) {
        writeStorageRaw(
          DRAW_STATS_CACHE_KEY,
          JSON.stringify(data.session.drawStats)
        );
      }
      persistSessionCache(data.session);
      return data.session;
    } catch {
      return null;
    }
  }, [session, persistSessionCache]);

  const handleUpdateGiftStatus = async (status: GiftStatus) => {
    if (!session) return;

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
    if (!session || !session.hasDrawn) return;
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
  };

  const handleSendMyGifteeMessage = async (text: string) => {
    if (!session || !session.hasDrawn) return;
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
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SnowfallOverlay enabled={snowEnabled} />

      <Navbar
        onOpenEntry={openEntryModal}
        isRegistered={Boolean(session)}
        participantCode={session?.regNo}
        snowEnabled={snowEnabled}
        onToggleSnow={() => writeStorageRaw(SNOW_KEY, String(!snowEnabled))}
        onJumpTo={jumpTo}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed left-1/2 top-20 z-40 -translate-x-1/2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-xs font-semibold text-emerald-900 shadow-md"
        >
          {toastMessage}
        </div>
      )}

      <main className="flex-1">
        <HeroDrawSimulator
          session={session}
          drawStats={session?.drawStats ?? drawStats}
          onOpenEntry={openEntryModal}
          onJumpToChat={() => jumpTo("santa-hub")}
        />

        <SecretSantaHub
          session={session}
          drawStats={session?.drawStats ?? drawStats}
          mySantaMessages={session?.mySantaMessages ?? []}
          myGifteeMessages={session?.myGifteeMessages ?? []}
          giftStatus={session?.giftStatus ?? "Picking Idea"}
          onSendMySantaMessage={handleSendMySantaMessage}
          onSendMyGifteeMessage={handleSendMyGifteeMessage}
          onUpdateGiftStatus={handleUpdateGiftStatus}
          onSaveCluesOnce={handleSaveCluesOnce}
          onOpenEntry={openEntryModal}
        />

        <DecorativeRules
          isAuthenticated={Boolean(session)}
          hasDrawn={Boolean(session?.hasDrawn)}
          onOpenEntry={openEntryModal}
        />
      </main>

      <Footer
        isAuthenticated={Boolean(session)}
        onOpenEntry={openEntryModal}
        onJumpTo={jumpTo}
      />

      <RegistrationModal
        isOpen={isVerificationOpen}
        entryMode={entryMode}
        onChangeEntryMode={setEntryMode}
        onClose={() => setIsVerificationOpen(false)}
        session={session}
        drawStats={session?.drawStats ?? drawStats}
        onVerifyLogin={handleVerifyLogin}
        onMarkDrawn={handleMarkDrawn}
        onLogout={handleLogout}
        onNotify={showNotice}
      />
    </div>
  );
}
