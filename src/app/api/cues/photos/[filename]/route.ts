import { NextResponse } from "next/server";
import path from "node:path";
import { readFile } from "node:fs/promises";
import {
  cueUploadDirectory,
  uploadedFilename,
  cueContentTypes,
} from "@/lib/server/cue-storage";
export const runtime = "nodejs";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  if (
    process.env.VERCEL ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    !uploadedFilename.test(filename)
  )
    return new NextResponse(null, { status: 404 });
  try {
    const bytes = await readFile(path.join(cueUploadDirectory(), filename));
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": cueContentTypes[filename.split(".").pop()!],
        "Content-Length": String(bytes.length),
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse(null, { status: 404 });
  }
}
