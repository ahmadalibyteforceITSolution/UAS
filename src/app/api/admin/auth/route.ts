import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionCookieValue,
  isAdminAuthenticated,
  verifyPasscode,
} from "@/lib/adminAuth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const passcode = String(body.passcode || "");

    if (!verifyPasscode(passcode)) {
      return NextResponse.json(
        { error: "Incorrect admin passcode." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ authenticated: true }, { status: 200 });
    res.cookies.set(ADMIN_COOKIE_NAME, createSessionCookieValue(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch (error) {
    console.error("POST /api/admin/auth error:", error);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false }, { status: 200 });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
