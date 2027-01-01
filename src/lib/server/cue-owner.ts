import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

interface OwnerSession {
  owner?: boolean;
}
const SESSION_TTL = 8 * 60 * 60;

export function ownerPassword() {
  const password = process.env.CUE_ADMIN_PASSWORD;
  return password && password.length >= 32 && password.length <= 256
    ? password
    : null;
}

export async function ownerSession() {
  const password = ownerPassword();
  if (!password) return null;
  return getIronSession<OwnerSession>(await cookies(), {
    password,
    cookieName: "cue-owner",
    ttl: SESSION_TTL,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    },
  });
}

export function passwordMatches(candidate: string, expected: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(candidate), digest(expected));
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    new URL(request.url).host;
  if (!origin) return false;
  try {
    const url = new URL(origin);
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      url.origin === origin &&
      url.host === host
    );
  } catch {
    return false;
  }
}

// This is a per-process backstop. A hosting edge can apply a shared limit too.
const attempts = new Map<string, { count: number; until: number }>();
const WINDOW_MS = 15 * 60 * 1000;
export function loginLimit(request: Request) {
  const key =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  for (const [address, entry] of attempts)
    if (entry.until <= now) attempts.delete(address);
  if (attempts.size >= 1024 && !attempts.has(key))
    return { allowed: false, retryAfter: 900 };
  const entry = attempts.get(key) ?? { count: 0, until: now + WINDOW_MS };
  attempts.set(key, entry);
  entry.count += 1;
  return {
    allowed: entry.count <= 5,
    retryAfter: Math.ceil((entry.until - now) / 1000),
  };
}
