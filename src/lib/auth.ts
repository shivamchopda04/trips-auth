import { cookies } from "next/headers";
import { COOKIE_NAME, verifySession, type SessionPayload } from "./session";

/** Server-side: read and verify the session cookie. Returns null if invalid. */
export async function getSession(): Promise<SessionPayload | null> {
  return verifySession(cookies().get(COOKIE_NAME)?.value);
}

import { redirect } from "next/navigation";
import { allowedRoles } from "./access";

/**
 * Layer 3 for pages: every protected page re-checks the session ON THE SERVER,
 * even though middleware already did. Never trust a single layer.
 * Returns the session, or null when the role is not allowed (page renders 403 UI).
 */
export async function requirePage(pathname: string) {
  const s = await getSession();
  if (!s) redirect(`/login?from=${encodeURIComponent(pathname)}`);
  if (!s.mfa) redirect(`/mfa?from=${encodeURIComponent(pathname)}`);
  const roles = allowedRoles(pathname);
  if (roles && !roles.includes(s.role)) return null;
  return s;
}
