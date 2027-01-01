import "server-only";
import path from "node:path";
import { readdir, mkdir, writeFile, unlink } from "node:fs/promises";
import { del, list, put } from "@vercel/blob";

export function cueUploadDirectory() {
  return (
    process.env.CUE_UPLOAD_DIR || path.join(process.cwd(), ".data", "cues")
  );
}
export function cueBlobConfigured() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
    (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN),
  );
}
export function cueStorageReady() {
  return cueBlobConfigured() || !process.env.VERCEL;
}
export const uploadedFilename =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|png|webp|gif)$/;
export const cueContentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

async function imageFiles(directory: string) {
  try {
    return (await readdir(directory, { withFileTypes: true }))
      .filter(
        (file) => file.isFile() && /\.(jpe?g|png|webp|gif)$/i.test(file.name),
      )
      .map((file) => file.name)
      .sort()
      .reverse();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}
async function uploadedPhotos() {
  if (cueBlobConfigured()) {
    const photos: { url: string; uploadedAt: Date }[] = [];
    let cursor: string | undefined;
    do {
      const result = await list({ prefix: "cues/", cursor, limit: 1000 });
      photos.push(
        ...result.blobs.filter((blob) =>
          uploadedFilename.test(blob.pathname.slice("cues/".length)),
        ),
      );
      cursor = result.hasMore ? result.cursor : undefined;
    } while (cursor);
    return photos
      .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())
      .map((photo) => photo.url);
  }
  if (process.env.VERCEL) return [];
  return (await imageFiles(cueUploadDirectory()))
    .filter((name) => uploadedFilename.test(name))
    .map((name) => `/api/cues/photos/${name}`);
}
export async function cuePhotos() {
  const [existing, uploaded] = await Promise.all([
    imageFiles(path.join(process.cwd(), "public", "cues")),
    uploadedPhotos(),
  ]);
  return [
    ...uploaded,
    ...existing.map((name) => `/cues/${encodeURIComponent(name)}`),
  ];
}

export async function saveCuePhotos(
  photos: { filename: string; buffer: Buffer }[],
) {
  if (!cueStorageReady()) throw new Error("Storage is not configured");
  const saved: string[] = [];
  const remote = cueBlobConfigured();
  if (!remote) await mkdir(cueUploadDirectory(), { recursive: true });
  try {
    for (const photo of photos) {
      if (remote) {
        const result = await put(`cues/${photo.filename}`, photo.buffer, {
          access: "public",
          addRandomSuffix: false,
          contentType: cueContentTypes[photo.filename.split(".").pop()!],
        });
        saved.push(result.url);
      } else {
        await writeFile(
          path.join(cueUploadDirectory(), photo.filename),
          photo.buffer,
          { flag: "wx" },
        );
        saved.push(`/api/cues/photos/${photo.filename}`);
      }
    }
  } catch (error) {
    await Promise.allSettled(
      saved.map((url) =>
        remote
          ? del(url)
          : unlink(path.join(cueUploadDirectory(), url.split("/").pop()!)),
      ),
    );
    throw error;
  }
  return saved;
}
