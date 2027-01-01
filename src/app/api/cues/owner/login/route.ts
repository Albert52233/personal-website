import { NextResponse } from "next/server";
import {
  loginLimit,
  ownerPassword,
  ownerSession,
  passwordMatches,
  sameOrigin,
} from "@/lib/server/cue-owner";
import { BodyTooLarge, limitedBody } from "@/lib/server/request-body";

export const runtime = "nodejs";
function reply(body: object, status: number, extra?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extra },
  });
}
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return reply({ error: "This request is not allowed." }, 403);
  const password = ownerPassword();
  if (!password)
    return reply({ error: "Owner access has not been configured." }, 503);
  const limit = loginLimit(request);
  if (!limit.allowed)
    return reply(
      { error: "Too many sign-in attempts. Try again in 15 minutes." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  try {
    const data = JSON.parse(
      new TextDecoder().decode(await limitedBody(request, 4096)),
    );
    if (
      typeof data?.password !== "string" ||
      data.password.length > 256 ||
      !passwordMatches(data.password, password)
    ) {
      return reply({ error: "Incorrect password." }, 401);
    }
    const session = await ownerSession();
    if (!session)
      return reply({ error: "Owner access has not been configured." }, 503);
    session.owner = true;
    await session.save();
    return reply({ ok: true }, 200);
  } catch (error) {
    if (error instanceof BodyTooLarge)
      return reply({ error: "The sign-in request is too large." }, 413);
    if (error instanceof SyntaxError)
      return reply({ error: "Invalid sign-in request." }, 400);
    return reply({ error: "Sign-in is temporarily unavailable." }, 503);
  }
}
