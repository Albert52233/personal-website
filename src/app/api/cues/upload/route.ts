import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { ownerSession, sameOrigin } from "@/lib/server/cue-owner";
import { cueStorageReady, saveCuePhotos } from "@/lib/server/cue-storage";
import { BodyTooLarge, limitedBody } from "@/lib/server/request-body";

export const runtime = "nodejs";
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_BATCH_SIZE = 4.25 * 1024 * 1024;
const formats: Record<string, string> = {
  jpeg: "jpg",
  png: "png",
  webp: "webp",
  gif: "gif",
};
function reply(body: object, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const session = await ownerSession();
  if (session?.owner !== true)
    return reply({ error: "Owner sign-in required." }, 401);
  if (!sameOrigin(request))
    return reply({ error: "This request is not allowed." }, 403);
  if (!cueStorageReady())
    return reply({ error: "Photo storage has not been connected yet." }, 503);
  let prepared: { filename: string; buffer: Buffer }[];
  try {
    const bytes = await limitedBody(request, MAX_BATCH_SIZE);
    const form = await new Response(bytes, {
      headers: { "Content-Type": request.headers.get("content-type") ?? "" },
    }).formData();
    const files = form.getAll("files");
    if (
      files.length === 0 ||
      files.length > 10 ||
      files.some((file) => !(file instanceof File))
    ) {
      return reply({ error: "Choose between 1 and 10 image files." }, 400);
    }
    if (
      files.some((file) => (file as File).size === 0) ||
      files.reduce((total, file) => total + (file as File).size, 0) >
        MAX_FILE_SIZE
    ) {
      return reply(
        { error: "Choose non-empty photos totaling at most 4 MB per upload." },
        413,
      );
    }
    prepared = await Promise.all(
      (files as File[]).map(async (file) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        const metadata = await sharp(buffer, {
          limitInputPixels: 40_000_000,
        }).metadata();
        const extension = metadata.format
          ? formats[metadata.format]
          : undefined;
        if (!extension || !metadata.width || !metadata.height)
          throw new Error("Unsupported image");
        return { filename: `${randomUUID()}.${extension}`, buffer };
      }),
    );
  } catch (error) {
    if (error instanceof BodyTooLarge)
      return reply({ error: "Upload at most 4 MB of photos at a time." }, 413);
    return reply(
      {
        error:
          "Choose valid JPG, PNG, WebP, or GIF images, up to 40 megapixels.",
      },
      400,
    );
  }
  try {
    return reply({ uploaded: await saveCuePhotos(prepared) }, 201);
  } catch {
    return reply(
      { error: "Photo storage is unavailable. Please try again later." },
      503,
    );
  }
}
