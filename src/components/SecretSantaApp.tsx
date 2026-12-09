"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  GIFTEE_AUTO_REPLIES,
  INITIAL_MY_GIFTEE_CHAT,
  INITIAL_MY_SANTA_CHAT,
  SANTA_AUTO_REPLIES,
  type ChatMessage,
  type GiftStatus,
  type SecretSantaRegistration,
} from "@/data/eventData";
import { DecorativeRules } from "./DecorativeRules";
import { Footer } from "./Footer";
import { HeroDrawSimulator } from "./HeroDrawSimulator";
import { Navbar } from "./Navbar";
import { RegistrationModal } from "./RegistrationModal";
import { SecretSantaHub } from "./SecretSantaHub";
import { SnowfallOverlay } from "./SnowfallOverlay";

const REGISTRATION_KEY = "eulim-santa-pass-v2";
const MY_SANTA_CHAT_KEY = "eulim-my-santa-chat-v2";
const MY_GIFTEE_CHAT_KEY = "eulim-my-giftee-chat-v2";
const GIFT_STATUS_KEY = "eulim-giftee-status-v2";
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
  const registrationRaw = useStoredString(REGISTRATION_KEY, null);
  const santaChatRaw = useStoredString(MY_SANTA_CHAT_KEY, null);
  const gifteeChatRaw = useStoredString(MY_GIFTEE_CHAT_KEY, null);
  const giftStatusRaw = useStoredString(GIFT_STATUS_KEY, "Picking Idea");
  const snowRaw = useStoredString(SNOW_KEY, "true");

  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [santaTyping, setSantaTyping] = useState(false);
  const [gifteeTyping, setGifteeTyping] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const registration = useMemo<SecretSantaRegistration | null>(() => {
    if (!registrationRaw) return null;
    try {
      const parsed = JSON.parse(registrationRaw) as SecretSantaRegistration;
      return parsed && parsed.participantCode ? parsed : null;
    } catch {
      return null;
    }
  }, [registrationRaw]);

  const mySantaMessages = useMemo<ChatMessage[]>(() => {
    if (!santaChatRaw) return INITIAL_MY_SANTA_CHAT;
    try {
      const parsed = JSON.parse(santaChatRaw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : INITIAL_MY_SANTA_CHAT;
    } catch {
      return INITIAL_MY_SANTA_CHAT;
    }
  }, [santaChatRaw]);

  const myGifteeMessages = useMemo<ChatMessage[]>(() => {
    if (!gifteeChatRaw) return INITIAL_MY_GIFTEE_CHAT;
    try {
      const parsed = JSON.parse(gifteeChatRaw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : INITIAL_MY_GIFTEE_CHAT;
    } catch {
      return INITIAL_MY_GIFTEE_CHAT;
    }
  }, [gifteeChatRaw]);

  const giftStatus: GiftStatus =
    giftStatusRaw === "Wrapped" || giftStatusRaw === "Ready to Gift"
      ? giftStatusRaw
      : "Picking Idea";

  const snowEnabled = snowRaw === null ? true : snowRaw === "true";

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSaveRegistration = (reg: SecretSantaRegistration) => {
    writeStorageRaw(REGISTRATION_KEY, JSON.stringify(reg));
  };

  const handleResetRegistration = () => {
    writeStorageRaw(REGISTRATION_KEY, null);
  };

  const handleSendMySantaMessage = (text: string) => {
    const outgoing: ChatMessage = {
      id: `me-santa-${Date.now()}`,
      sender: "me",
      text,
      timestamp: formatTime(),
    };
    const updated = [...mySantaMessages, outgoing];
    writeStorageRaw(MY_SANTA_CHAT_KEY, JSON.stringify(updated));

    setSantaTyping(true);
    const replyIndex = updated.filter((m) => m.sender === "me").length - 1;
    const timerId = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `them-santa-${Date.now()}`,
        sender: "them",
        text: SANTA_AUTO_REPLIES[replyIndex % SANTA_AUTO_REPLIES.length],
        timestamp: formatTime(),
      };
      const latestRaw = readStorageRaw(MY_SANTA_CHAT_KEY);
      const latest = latestRaw
        ? (JSON.parse(latestRaw) as ChatMessage[])
        : updated;
      writeStorageRaw(MY_SANTA_CHAT_KEY, JSON.stringify([...latest, reply]));
      setSantaTyping(false);
    }, 850);
    timersRef.current.push(timerId);
  };

  const handleSendMyGifteeMessage = (text: string) => {
    const outgoing: ChatMessage = {
      id: `me-giftee-${Date.now()}`,
      sender: "me",
      text,
      timestamp: formatTime(),
    };
    const updated = [...myGifteeMessages, outgoing];
    writeStorageRaw(MY_GIFTEE_CHAT_KEY, JSON.stringify(updated));

    setGifteeTyping(true);
    const replyIndex = updated.filter((m) => m.sender === "me").length - 1;
    const timerId = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `them-giftee-${Date.now()}`,
        sender: "them",
        text: GIFTEE_AUTO_REPLIES[replyIndex % GIFTEE_AUTO_REPLIES.length],
        timestamp: formatTime(),
      };
      const latestRaw = readStorageRaw(MY_GIFTEE_CHAT_KEY);
      const latest = latestRaw
        ? (JSON.parse(latestRaw) as ChatMessage[])
        : updated;
      writeStorageRaw(MY_GIFTEE_CHAT_KEY, JSON.stringify([...latest, reply]));
      setGifteeTyping(false);
    }, 850);
    timersRef.current.push(timerId);
  };

  const handleResetChats = () => {
    writeStorageRaw(MY_SANTA_CHAT_KEY, null);
    writeStorageRaw(MY_GIFTEE_CHAT_KEY, null);
    setSantaTyping(false);
    setGifteeTyping(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SnowfallOverlay enabled={snowEnabled} />

      <Navbar
        onOpenRegistration={() => setIsRegistrationOpen(true)}
        isRegistered={Boolean(registration)}
        participantCode={registration?.participantCode}
        snowEnabled={snowEnabled}
        onToggleSnow={() => writeStorageRaw(SNOW_KEY, String(!snowEnabled))}
        onJumpTo={jumpTo}
      />

      <main className="flex-1">
        <HeroDrawSimulator
          registration={registration}
          onOpenRegistration={() => setIsRegistrationOpen(true)}
          onJumpToChat={() => jumpTo("santa-hub")}
        />

        <SecretSantaHub
          registration={registration}
          mySantaMessages={mySantaMessages}
          myGifteeMessages={myGifteeMessages}
          giftStatus={giftStatus}
          onSendMySantaMessage={handleSendMySantaMessage}
          onSendMyGifteeMessage={handleSendMyGifteeMessage}
          onUpdateGiftStatus={(status) =>
            writeStorageRaw(GIFT_STATUS_KEY, status)
          }
          onResetChats={handleResetChats}
          onOpenRegistration={() => setIsRegistrationOpen(true)}
          santaTyping={santaTyping}
          gifteeTyping={gifteeTyping}
        />

        <DecorativeRules
          onOpenRegistration={() => setIsRegistrationOpen(true)}
        />
      </main>

      <Footer
        onOpenRegistration={() => setIsRegistrationOpen(true)}
        onJumpTo={jumpTo}
      />

      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        existingRegistration={registration}
        onSaveRegistration={handleSaveRegistration}
        onResetRegistration={handleResetRegistration}
      />
    </div>
  );
}
