import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type {
  ChatMessage,
  DrawStats,
  GiftStatus,
  VerifiedSantaSession,
} from "@/data/eventData";
import {
  findStudentByRegNo,
  generateLockedDerangement,
  isValidDerangement,
  STUDENT_ROSTER,
} from "./santaRoster";

interface StudentProfileRecord {
  clueTags: string[];
  bioHint: string;
  cluesLocked: boolean;
  hasDrawn?: boolean;
  hasRevealed?: boolean;
  giftStatus: GiftStatus;
  updatedAt: string;
}

interface StoredThreadMessage {
  id: string;
  senderRegNo: string;
  text: string;
  timestamp: string;
}

interface SantaServerState {
  seedId: string;
  lockedAt: string;
  assignments: Record<string, string>;
  profiles: Record<string, StudentProfileRecord>;
  threads: Record<string, StoredThreadMessage[]>;
}

const DERANGEMENT_SEED =
  process.env.SANTA_DERANGEMENT_SEED ??
  "eulim-secret-santa-2026-christ-ncr-locked-cycle";

const SESSION_SECRET =
  process.env.SANTA_SESSION_SECRET ??
  "eulim-secret-santa-2026-session-hmac-key";

export const SESSION_COOKIE_NAME = "eulim_santa_session";

const STATE_DIR = path.join(process.cwd(), ".santa-data");
const STATE_FILE = path.join(STATE_DIR, "santa-state.json");

const DEFAULT_CLUE_PLACEHOLDERS = [
  "Surprise Me",
  "Festive Treats",
  "Cozy Vibes",
];

let cachedState: SantaServerState | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function createInitialState(): SantaServerState {
  const assignments = generateLockedDerangement(STUDENT_ROSTER, DERANGEMENT_SEED);
  return {
    seedId: "eulim-2026-v1",
    lockedAt: new Date().toISOString(),
    assignments,
    profiles: {},
    threads: {},
  };
}

async function persistState(state: SantaServerState): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    try {
      await fs.mkdir(STATE_DIR, { recursive: true });
      const tempFile = `${STATE_FILE}.tmp`;
      await fs.writeFile(tempFile, JSON.stringify(state, null, 2), "utf8");
      await fs.rename(tempFile, STATE_FILE);
    } catch {
      // Keep in-memory state if filesystem is read-only (e.g. edge/serverless)
    }
  });
  await writeQueue;
}

async function loadState(): Promise<SantaServerState> {
  if (cachedState && isValidDerangement(cachedState.assignments, STUDENT_ROSTER)) {
    return cachedState;
  }

  try {
    const raw = await fs.readFile(STATE_FILE, "utf8");
    const parsed = JSON.parse(raw) as SantaServerState;
    if (parsed && isValidDerangement(parsed.assignments, STUDENT_ROSTER)) {
      cachedState = {
        seedId: parsed.seedId || "eulim-2026-v1",
        lockedAt: parsed.lockedAt || new Date().toISOString(),
        assignments: parsed.assignments,
        profiles: parsed.profiles ?? {},
        threads: parsed.threads ?? {},
      };
      return cachedState;
    }
  } catch {
    // Initialize fresh locked state if file does not exist yet
  }

  const initial = createInitialState();
  cachedState = initial;
  await persistState(initial);
  return initial;
}

function getReverseSantaRegNo(
  assignments: Record<string, string>,
  gifteeRegNo: string
): string {
  for (const [giver, receiver] of Object.entries(assignments)) {
    if (receiver === gifteeRegNo) return giver;
  }
  throw new Error(`No Secret Santa found for registration ${gifteeRegNo}`);
}

function getThreadKey(santaRegNo: string, gifteeRegNo: string): string {
  return `${santaRegNo}::${gifteeRegNo}`;
}

function formatMessagesForViewer(
  messages: StoredThreadMessage[] | undefined,
  viewerRegNo: string,
  emptyFallback: ChatMessage[]
): ChatMessage[] {
  if (!messages || messages.length === 0) {
    return emptyFallback;
  }
  return messages.map((msg) => ({
    id: msg.id,
    sender: msg.senderRegNo === viewerRegNo ? "me" : "them",
    text: msg.text,
    timestamp: msg.timestamp,
  }));
}

function formatServerTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function signRegNo(regNo: string): string {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(regNo)
    .digest("hex");
}

export function createSessionToken(regNo: string): string {
  const sig = signRegNo(regNo);
  return `${regNo}.${sig}`;
}

export function verifySessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx <= 0) return null;

  const regNo = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = signRegNo(regNo);

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  const student = findStudentByRegNo(regNo);
  return student ? student.regNo : null;
}

function computeDrawStats(state: SantaServerState): DrawStats {
  const total = STUDENT_ROSTER.length;
  let drawn = 0;
  for (const student of STUDENT_ROSTER) {
    const profile = state.profiles[student.regNo];
    if (profile?.hasDrawn || profile?.hasRevealed) {
      drawn += 1;
    }
  }
  return {
    total,
    drawn,
    remaining: Math.max(0, total - drawn),
  };
}

export async function getPublicDrawStats(): Promise<DrawStats> {
  const state = await loadState();
  return computeDrawStats(state);
}

export async function buildVerifiedSession(
  regNo: string
): Promise<VerifiedSantaSession> {
  const state = await loadState();
  const student = findStudentByRegNo(regNo);
  if (!student) {
    throw new Error("Student not found in roster.");
  }

  const gifteeRegNo = state.assignments[student.regNo];
  const gifteeStudent = findStudentByRegNo(gifteeRegNo);
  if (!gifteeStudent) {
    throw new Error("Assigned giftee not found in roster.");
  }

  const mySantaRegNo = getReverseSantaRegNo(state.assignments, student.regNo);

  const myProfile = state.profiles[student.regNo];
  const gifteeProfile = state.profiles[gifteeStudent.regNo];
  const hasDrawn = Boolean(myProfile?.hasDrawn || myProfile?.hasRevealed);

  const mySantaThreadKey = getThreadKey(mySantaRegNo, student.regNo);
  const myGifteeThreadKey = getThreadKey(student.regNo, gifteeStudent.regNo);

  const santaWelcome: ChatMessage[] = [
    {
      id: `welcome-santa-${student.regNo}`,
      sender: "them",
      text: `Ho ho ho, ${student.codename}! Your Secret Santa is locked in 🎅 Share your 3 clues or drop a friendly hint here!`,
      timestamp: "Locked Match",
    },
  ];

  const gifteeWelcome: ChatMessage[] = [
    {
      id: `welcome-giftee-${hasDrawn ? gifteeStudent.regNo : "locked"}`,
      sender: "them",
      text: hasDrawn
        ? `Hey Secret Santa! I'm ${gifteeStudent.codename} 🎁 Feel free to send me anonymous riddles or ask about gift preferences!`
        : "Complete your one-time Mystery Draw to unlock your private chat with your Secret Santee! 🎁",
      timestamp: hasDrawn ? "Locked Match" : "Pending Draw",
    },
  ];

  return {
    regNo: student.regNo,
    fullName: student.name,
    firstName: student.name.split(" ")[0] ?? student.name,
    className: student.className,
    myCodename: student.codename,
    clueTags: myProfile?.clueTags ?? [],
    bioHint: myProfile?.bioHint ?? "",
    cluesLocked: Boolean(myProfile?.cluesLocked),
    hasDrawn,
    hasRevealed: hasDrawn,
    giftStatus: myProfile?.giftStatus ?? "Picking Idea",
    drawStats: computeDrawStats(state),
    assignedGiftee: hasDrawn
      ? {
          codename: gifteeStudent.codename,
          name: gifteeStudent.name,
          className: gifteeStudent.className,
          clues:
            gifteeProfile?.cluesLocked && gifteeProfile.clueTags.length > 0
              ? gifteeProfile.clueTags
              : DEFAULT_CLUE_PLACEHOLDERS,
          bioHint:
            gifteeProfile?.cluesLocked && gifteeProfile.bioHint
              ? gifteeProfile.bioHint
              : "Your match hasn't added a custom bio yet — drop them an anonymous note in Santa Chat!",
          cluesLocked: Boolean(gifteeProfile?.cluesLocked),
        }
      : {
          codename: "Mystery Match",
          name: "Hidden until draw",
          className: "",
          clues: DEFAULT_CLUE_PLACEHOLDERS,
          bioHint: "Complete your one-time Mystery Draw to reveal your Secret Santee!",
          cluesLocked: false,
        },
    mySantaMessages: formatMessagesForViewer(
      state.threads[mySantaThreadKey],
      student.regNo,
      santaWelcome
    ),
    myGifteeMessages: hasDrawn
      ? formatMessagesForViewer(
          state.threads[myGifteeThreadKey],
          student.regNo,
          gifteeWelcome
        )
      : gifteeWelcome,
  };
}

export async function saveStudentCluesOnce(
  regNo: string,
  clueTags: string[],
  bioHint: string
): Promise<{ ok: true; session: VerifiedSantaSession } | { ok: false; error: string }> {
  const state = await loadState();
  const existing = state.profiles[regNo];
  if (existing?.cluesLocked) {
    return {
      ok: false,
      error: "Your 3 clues and bio/hint are already saved and shared with your Secret Santa.",
    };
  }

  const cleanedTags = Array.from(
    new Set(clueTags.map((t) => t.trim()).filter(Boolean))
  ).slice(0, 3);

  if (cleanedTags.length === 0) {
    return { ok: false, error: "Please select or add at least 1 clue tag (up to 3)." };
  }

  state.profiles[regNo] = {
    clueTags: cleanedTags,
    bioHint: bioHint.trim().slice(0, 180),
    cluesLocked: true,
    hasDrawn: Boolean(existing?.hasDrawn || existing?.hasRevealed),
    hasRevealed: Boolean(existing?.hasRevealed || existing?.hasDrawn),
    giftStatus: existing?.giftStatus ?? "Picking Idea",
    updatedAt: new Date().toISOString(),
  };

  await persistState(state);
  const session = await buildVerifiedSession(regNo);
  return { ok: true, session };
}

export async function markStudentRevealed(
  regNo: string
): Promise<VerifiedSantaSession> {
  const state = await loadState();
  const existing = state.profiles[regNo];
  if (!existing?.hasDrawn || !existing?.hasRevealed) {
    state.profiles[regNo] = {
      clueTags: existing?.clueTags ?? [],
      bioHint: existing?.bioHint ?? "",
      cluesLocked: Boolean(existing?.cluesLocked),
      hasDrawn: true,
      hasRevealed: true,
      giftStatus: existing?.giftStatus ?? "Picking Idea",
      updatedAt: new Date().toISOString(),
    };
    await persistState(state);
  }
  return buildVerifiedSession(regNo);
}

export async function updateStudentGiftStatus(
  regNo: string,
  giftStatus: GiftStatus
): Promise<VerifiedSantaSession> {
  const state = await loadState();
  const existing = state.profiles[regNo];
  state.profiles[regNo] = {
    clueTags: existing?.clueTags ?? [],
    bioHint: existing?.bioHint ?? "",
    cluesLocked: Boolean(existing?.cluesLocked),
    hasDrawn: Boolean(existing?.hasDrawn || existing?.hasRevealed),
    hasRevealed: Boolean(existing?.hasRevealed || existing?.hasDrawn),
    giftStatus,
    updatedAt: new Date().toISOString(),
  };
  await persistState(state);
  return buildVerifiedSession(regNo);
}

export async function appendThreadMessage(
  regNo: string,
  channel: "to-santa" | "to-giftee",
  text: string
): Promise<VerifiedSantaSession> {
  const state = await loadState();
  const cleanText = text.trim().slice(0, 400);
  if (!cleanText) {
    return buildVerifiedSession(regNo);
  }

  const myProfile = state.profiles[regNo];
  const hasDrawn = Boolean(myProfile?.hasDrawn || myProfile?.hasRevealed);
  if (channel === "to-giftee" && !hasDrawn) {
    return buildVerifiedSession(regNo);
  }

  const threadKey =
    channel === "to-santa"
      ? getThreadKey(getReverseSantaRegNo(state.assignments, regNo), regNo)
      : getThreadKey(regNo, state.assignments[regNo]);

  const current = state.threads[threadKey] ?? [];
  current.push({
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    senderRegNo: regNo,
    text: cleanText,
    timestamp: formatServerTime(),
  });
  state.threads[threadKey] = current;

  await persistState(state);
  return buildVerifiedSession(regNo);
}
