import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "velomed_admin_session";

function getAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || "admin123").trim();
}

function getSessionToken(): string {
  const secret = getAdminPasscode();
  return crypto
    .createHmac("sha256", secret)
    .update("velomed-admin-authenticated-v1")
    .digest("hex");
}

export function verifyPasscode(input: string): boolean {
  const expected = getAdminPasscode();
  const actual = input.trim();
  const expectedBuf = Buffer.from(expected);
  const actualBuf = Buffer.from(actual);
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function createSessionCookieValue(): string {
  return getSessionToken();
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = getSessionToken();
  const tokenBuf = Buffer.from(token);
  const expectedBuf = Buffer.from(expected);
  if (tokenBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(tokenBuf, expectedBuf);
}
