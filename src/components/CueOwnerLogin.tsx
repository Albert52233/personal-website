"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function CueOwnerLogin() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = new FormData(form).get("password");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/cues/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Sign-in failed. Please try again.");
      form.reset();
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Sign-in failed. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={signIn} className="owner-form">
      <h2>Owner sign-in</h2>
      <p>Sign in to add photos. Your session lasts up to eight hours.</p>
      <label htmlFor="owner-password">Owner password</label>
      <input
        id="owner-password"
        name="password"
        type="password"
        required
        maxLength={256}
        autoComplete="current-password"
        aria-describedby={error ? "owner-login-error" : undefined}
        aria-invalid={Boolean(error)}
      />
      {error && (
        <p role="alert" id="owner-login-error" className="owner-error">
          {error}
        </p>
      )}
      <button type="submit" className="button button-primary" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
