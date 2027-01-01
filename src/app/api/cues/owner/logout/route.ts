import { NextResponse } from "next/server";
import { ownerSession, sameOrigin } from "@/lib/server/cue-owner";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "This request is not allowed." },
      { status: 403 },
    );
  const session = await ownerSession();
  session?.destroy();
  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
