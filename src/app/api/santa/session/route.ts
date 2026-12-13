import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  buildVerifiedSession,
  getPublicDrawStats,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/santaServerStore";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const regNo = verifySessionToken(token);

  if (!regNo) {
    if (token) {
      cookieStore.delete(SESSION_COOKIE_NAME);
    }
    const drawStats = await getPublicDrawStats();
    return NextResponse.json({ authenticated: false, session: null, drawStats });
  }

  const session = await buildVerifiedSession(regNo);
  return NextResponse.json({
    authenticated: true,
    session,
    drawStats: session.drawStats,
  });
}
