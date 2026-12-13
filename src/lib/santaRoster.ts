import crypto from "node:crypto";

export interface StudentRosterEntry {
  regNo: string;
  name: string;
  className: string;
  codename: string;
}

const RAW_ROSTER: ReadonlyArray<{
  regNo: string;
  name: string;
  className: string;
  codename: string;
}> = [
    { regNo: "26215019", name: "Jaskirat singh khokhar", className: "1 BCA-A", codename: "Snowy Comet" },
    { regNo: "26215036", name: "Tanveer Singh", className: "1 BCA-A", codename: "Cocoa Reindeer" },
    { regNo: "26215456", name: "Annushreya Pasari", className: "1 EDA", codename: "Starry Elf" },
    { regNo: "25215221", name: "Manmeet Singh", className: "3 BDA", codename: "Candy Cane Moose" },
    { regNo: "25215242", name: "Kripa M. John", className: "3 BDA", codename: "Chestnut Hare" },
    { regNo: "25215106", name: "Anstin Saju", className: "3 BCA-B", codename: "Nutmeg Sparrow" },
    { regNo: "26215426", name: "Lavya Dev", className: "1 EDA", codename: "Jingle Panda" },
    { regNo: "25215138", name: "Rahul Roy", className: "3 BCA-B", codename: "Icicle Hedgehog" },
    { regNo: "24215143", name: "Vidhusi Bhaduria", className: "5 BCA-A", codename: "Pinecone Robin" },
    { regNo: "2615126", name: "Naunidh", className: "1 BCA B", codename: "Silver Pine Wolf" },
    { regNo: "25215152", name: "Tushar Daga", className: "3 BCA-B", codename: "Cinnamon Otter" },
    { regNo: "25215219", name: "Lavanya Juneja", className: "3 BDA", codename: "Gingerbread Jay" },
    { regNo: "24215224", name: "Shayan Azmi", className: "5 BDA", codename: "Fireside Dove" },
    { regNo: "25215139", name: "Rishabh Tejwani", className: "3 BCA-B", codename: "Winterberry Swan" },
    { regNo: "26215409", name: "Ananya Gupta", className: "1 EDA", codename: "Peppermint Lynx" },
    { regNo: "26215011", name: "Aryan dhanjal", className: "1 BCA-A", codename: "Frosty Fox" },
    { regNo: "25215222", name: "Mansha Rathor", className: "3 BDA", codename: "Cranberry Wren" },
    { regNo: "25215062", name: "Mann sahni", className: "3 BCA-A", codename: "Bells Squirrel" },
    { regNo: "26215015", name: "Drishya Sain", className: "1 BCA-A", codename: "Holly Badger" },
    { regNo: "25215159", name: "Aadinath P sajeevan", className: "3 BCA-B", codename: "Sugarplum Seal" },
    { regNo: "25215157", name: "Yashika Singhal", className: "3 BCA-B", codename: "Garland Falcon" },
    { regNo: "25215141", name: "Shikhar Sinha", className: "3 BCA-B", codename: "Evergreen Stag" },
    { regNo: "25215031", name: "Kunal", className: "3 BCA A", codename: "Mistletoe Finch" },
    { regNo: "26215033", name: "Rufus Rency Mathew", className: "1 BCA-A", codename: "Tinsel Owl" },
  ];

const INVISIBLE_CHARS_RE = /[\u200B-\u200D\u2060\uFEFF]/g;

/** Strips invisible Unicode characters and extra whitespace. */
export function sanitizeRosterText(value: string): string {
  return value.replace(INVISIBLE_CHARS_RE, "").trim().replace(/\s+/g, " ");
}

/** Normalizes user input (trimmed, lowercase, invisible chars removed). */
export function normalizeInput(value: string): string {
  return sanitizeRosterText(value).toLowerCase();
}

/** Extracts the normalized first word of a student's full name. */
export function getNormalizedFirstName(fullName: string): string {
  const cleaned = normalizeInput(fullName);
  return cleaned.split(" ")[0] ?? "";
}

export const STUDENT_ROSTER: ReadonlyArray<StudentRosterEntry> = RAW_ROSTER.map(
  (entry) => ({
    regNo: sanitizeRosterText(entry.regNo),
    name: sanitizeRosterText(entry.name),
    className: sanitizeRosterText(entry.className),
    codename: entry.codename,
  })
);

const ROSTER_BY_REG_NO = new Map<string, StudentRosterEntry>(
  STUDENT_ROSTER.map((student) => [student.regNo.toLowerCase(), student])
);

export function findStudentByRegNo(regNo: string): StudentRosterEntry | null {
  return ROSTER_BY_REG_NO.get(normalizeInput(regNo)) ?? null;
}

/**
 * Verifies a student against the roster using First Name + Registration No.
 * Matches case-insensitively and trimmed against the first word of Name.
 */
export function verifyStudentCredentials(
  firstNameInput: string,
  regNoInput: string
): StudentRosterEntry | null {
  const normalizedReg = normalizeInput(regNoInput);
  const normalizedFirst = normalizeInput(firstNameInput);
  if (!normalizedReg || !normalizedFirst) return null;

  const student = ROSTER_BY_REG_NO.get(normalizedReg);
  if (!student) return null;

  const rosterFirstName = getNormalizedFirstName(student.name);
  if (rosterFirstName !== normalizedFirst) return null;

  return student;
}

/** Deterministic integer in [0, maxExclusive) from SHA-256(seed, step). */
function deterministicInt(seed: string, step: number, maxExclusive: number): number {
  const digest = crypto
    .createHash("sha256")
    .update(`${seed}::step-${step}`)
    .digest();
  const value = digest.readUInt32BE(0);
  return value % maxExclusive;
}

/**
 * Generates a deterministic, single-cycle derangement using Sattolo's algorithm.
 * Every student gives to and receives from exactly one unique student, with zero self-matches.
 */
export function generateLockedDerangement(
  roster: ReadonlyArray<StudentRosterEntry>,
  seed: string
): Record<string, string> {
  if (roster.length < 2) {
    throw new Error("Secret Santa derangement requires at least 2 participants.");
  }

  const givers = roster.map((s) => s.regNo);
  const receivers = [...givers];

  let step = 0;
  for (let i = receivers.length - 1; i > 0; i -= 1) {
    // Sattolo's algorithm swaps with index j strictly in [0, i - 1],
    // guaranteeing a single permutation cycle of length N (no fixed points).
    const j = deterministicInt(seed, step, i);
    step += 1;
    const temp = receivers[i];
    receivers[i] = receivers[j];
    receivers[j] = temp;
  }

  const assignments: Record<string, string> = {};
  for (let i = 0; i < givers.length; i += 1) {
    assignments[givers[i]] = receivers[i];
  }

  if (!isValidDerangement(assignments, roster)) {
    throw new Error("Generated assignment failed derangement verification.");
  }

  return assignments;
}

/** Verifies 1-to-1 bijection and no self-assignments across the entire roster. */
export function isValidDerangement(
  assignments: Record<string, string> | undefined,
  roster: ReadonlyArray<StudentRosterEntry>
): boolean {
  if (!assignments) return false;

  const expected = new Set(roster.map((s) => s.regNo));
  const keys = Object.keys(assignments);
  if (keys.length !== expected.size) return false;

  const seenReceivers = new Set<string>();
  for (const giver of expected) {
    const receiver = assignments[giver];
    if (!receiver || !expected.has(receiver)) return false;
    if (giver === receiver) return false;
    if (seenReceivers.has(receiver)) return false;
    seenReceivers.add(receiver);
  }

  return seenReceivers.size === expected.size;
}
