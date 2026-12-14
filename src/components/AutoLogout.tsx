"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// STRETCH: when the JWT expires, log the user out and send them to /login.
export default function AutoLogout() {
  const router = useRouter();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    fetch("/api/me").then(async (r) => {
      if (!r.ok) return;
      const { expiresAt } = await r.json();
      const ms = expiresAt * 1000 - Date.now();
      timer = setTimeout(async () => {
        await fetch("/api/logout", { method: "POST" });
        router.push("/login?expired=1");
        router.refresh();
      }, Math.max(ms, 0));
    });
    return () => clearTimeout(timer);
  }, [router]);
  return null;
}
