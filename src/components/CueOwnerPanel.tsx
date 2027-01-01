"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import CueGallery from "./CueGallery";

export default function CueOwnerPanel({
  storageReady,
}: {
  storageReady: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [revision, setRevision] = useState(0);
  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const files = data.getAll("files") as File[];
    setError("");
    setNotice("");
    if (
      files.length > 10 ||
      files.some((file) => file.size === 0) ||
      files.reduce((total, file) => total + file.size, 0) > 4 * 1024 * 1024
    ) {
      setError("Choose up to 10 photos totaling at most 4 MB per upload.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/cues/upload", {
        method: "POST",
        body: data,
      });
      if (response.status === 401) {
        router.refresh();
        return;
      }
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Upload failed. Please try again.");
      form.reset();
      setNotice(
        `${result.uploaded.length} ${result.uploaded.length === 1 ? "photo" : "photos"} added to your public collection.`,
      );
      setRevision((value) => value + 1);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Upload failed. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function signOut() {
    setSigningOut(true);
    setError("");
    try {
      const response = await fetch("/api/cues/owner/logout", {
        method: "POST",
      });
      if (!response.ok) throw new Error();
      router.refresh();
    } catch {
      setError("Couldn’t sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }
  return (
    <>
      <div className="owner-toolbar">
        <p>Signed in as owner</p>
        <button
          className="button button-secondary"
          type="button"
          onClick={signOut}
          disabled={signingOut || busy}
        >
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
      {!storageReady && (
        <div className="owner-notice" id="cue-storage-notice">
          <h2>Connect photo storage to upload</h2>
          <p>
            You can choose photos from your computer now. To upload them,
            connect a public Vercel Blob store to this project and redeploy.
            Your deployment needs automatic Blob credentials or
            BLOB_READ_WRITE_TOKEN.
          </p>
        </div>
      )}
      <form className="owner-form" onSubmit={upload}>
        <h2>Add photos</h2>
        <p>Uploaded photos will be visible in the public cue collection.</p>
        <label htmlFor="cue-files">Choose photos</label>
        <input
          id="cue-files"
          type="file"
          name="files"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          required
          disabled={busy}
          aria-describedby={
            storageReady ? "cue-file-help" : "cue-file-help cue-storage-notice"
          }
        />
        <p id="cue-file-help" className="owner-help">
          JPG, PNG, WebP, or GIF. Up to 10 photos and 4 MB total per upload.
        </p>
        <button
          className="button button-primary"
          type="submit"
          disabled={busy || !storageReady}
        >
          {busy ? "Uploading…" : "Upload photos"}
        </button>
      </form>
      {error && (
        <p role="alert" className="owner-error owner-feedback">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="owner-success owner-feedback">
          {notice}
        </p>
      )}
      <section
        className="owner-preview"
        aria-labelledby="owner-preview-heading"
      >
        <h2 id="owner-preview-heading">Your collection</h2>
        <CueGallery key={revision} />
      </section>
    </>
  );
}
