import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  appendThreadMessage,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/santaServerStore";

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

  const payload = body as { channel?: unknown; text?: unknown };
  if (
    (payload.channel !== "to-santa" && payload.channel !== "to-giftee") ||
    typeof payload.text !== "string" ||
    !payload.text.trim()
  ) {
    return NextResponse.json(
      { error: "Invalid message payload." },
      { status: 400 }
    );
  }

  const session = await appendThreadMessage(regNo, payload.channel, payload.text);
  return NextResponse.json({ session });
}
