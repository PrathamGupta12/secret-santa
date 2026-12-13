import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { GiftStatus } from "@/data/eventData";
import {
  markStudentRevealed,
  saveStudentCluesOnce,
  SESSION_COOKIE_NAME,
  updateStudentGiftStatus,
  verifySessionToken,
} from "@/lib/santaServerStore";

const VALID_STATUSES: GiftStatus[] = ["Picking Idea", "Wrapped", "Ready to Gift"];

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const regNo = verifySessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value);
  if (!regNo) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = body as {
    clueTags?: unknown;
    bioHint?: unknown;
    giftStatus?: unknown;
    hasDrawn?: unknown;
    hasRevealed?: unknown;
  };

  if (payload.hasDrawn === true || payload.hasRevealed === true) {
    const session = await markStudentRevealed(regNo);
    return NextResponse.json({ session });
  }

  if (typeof payload.giftStatus === "string") {
    if (!VALID_STATUSES.includes(payload.giftStatus as GiftStatus)) {
      return NextResponse.json({ error: "Invalid gift status." }, { status: 400 });
    }
    const session = await updateStudentGiftStatus(
      regNo,
      payload.giftStatus as GiftStatus
    );
    return NextResponse.json({ session });
  }

  if (Array.isArray(payload.clueTags)) {
    const tags = payload.clueTags.filter(
      (item): item is string => typeof item === "string"
    );
    const bioHint = typeof payload.bioHint === "string" ? payload.bioHint : "";
    const result = await saveStudentCluesOnce(regNo, tags, bioHint);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 409 });
    }
    return NextResponse.json({ session: result.session });
  }

  return NextResponse.json({ error: "No valid profile update provided." }, { status: 400 });
}
