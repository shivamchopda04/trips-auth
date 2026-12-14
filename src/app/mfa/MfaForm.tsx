"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const RESEND_SECONDS = 30;

export default function MfaForm() {
  const router = useRouter();
  const from = useSearchParams().get("from") || "/my-trips";
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setInfo(""); setBusy(true);
    const res = await fetch("/api/mfa/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) {
      router.push(from);
      router.refresh();
      return;
    }
    setError(data.error ?? "Verification failed");
    if (typeof data.attemptsLeft === "number") setAttemptsLeft(data.attemptsLeft);
    setCode("");
    if (data.locked || res.status === 401 && data.error === "Please log in again") {
      setTimeout(() => router.push("/login"), 1500);
    }
  }

  function resend() {
    setSeconds(RESEND_SECONDS);
    setInfo("A new code was sent (demo: it is still 123456).");
  }

  return (
    <form onSubmit={submit}>
      <input
        className="code"
        inputMode="numeric"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
        placeholder="------"
        aria-label="6-digit code"
        autoFocus
      />
      {error && <div className="err" role="alert">{error}</div>}
      {attemptsLeft !== null && <div className="err">{attemptsLeft} of 3 attempts left</div>}
      {info && <div style={{ color: "#047857", fontSize: 14 }}>{info}</div>}
      <p>
        <button type="submit" disabled={busy || code.length !== 6}>Verify</button>{" "}
        {seconds > 0 ? (
          <span>Resend in {seconds}s</span>
        ) : (
          <button type="button" className="link" onClick={resend}>Resend code</button>
        )}
      </p>
    </form>
  );
}
