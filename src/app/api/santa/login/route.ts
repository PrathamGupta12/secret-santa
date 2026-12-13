import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { VERIFICATION_ERROR_MESSAGE } from "@/data/eventData";
import { verifyStudentCredentials } from "@/lib/santaRoster";
import {
  buildVerifiedSession,
  createSessionToken,
  SESSION_COOKIE_NAME,
} from "@/lib/santaServerStore";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: VERIFICATION_ERROR_MESSAGE },
      { status: 400 }
    );
  }

  const firstName =
    typeof (body as { firstName?: unknown })?.firstName === "string"
      ? (body as { firstName: string }).firstName
      : "";
  const regNo =
    typeof (body as { regNo?: unknown })?.regNo === "string"
      ? (body as { regNo: string }).regNo
      : "";

  const student = verifyStudentCredentials(firstName, regNo);
  if (!student) {
    return NextResponse.json(
      { error: VERIFICATION_ERROR_MESSAGE },
      { status: 401 }
    );
  }

  const session = await buildVerifiedSession(student.regNo);
  const token = createSessionToken(student.regNo);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return NextResponse.json({ session });
}
