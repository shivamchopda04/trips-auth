import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

// Layer 1 (UI only): links are hidden by role. This is UX, NOT security.
export default async function Header() {
  const s = await getSession();
  const loggedIn = s?.mfa;
  return (
    <header className="top">
      <nav>
        <Link href="/">Home</Link>
        {loggedIn && <Link href="/my-trips">My Trips</Link>}
        {loggedIn && (s!.role === "agent" || s!.role === "admin") && <Link href="/agent">Agent</Link>}
        {loggedIn && s!.role === "admin" && <Link href="/admin">Admin</Link>}
      </nav>
      <div className="who">
        {loggedIn ? (
          <>
            <span>{s!.name} <span className="badge">{s!.role}</span></span>
            <LogoutButton />
          </>
        ) : (
          <Link href="/login" style={{ color: "#fff" }}>Login</Link>
        )}
      </div>
    </header>
  );
}
