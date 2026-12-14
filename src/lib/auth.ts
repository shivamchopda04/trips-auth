import { cookies } from "next/headers";
import { COOKIE_NAME, verifySession, type SessionPayload } from "./session";

/** Server-side: read and verify the session cookie. Returns null if invalid. */
export async function getSession(): Promise<SessionPayload | null> {
  return verifySession(cookies().get(COOKIE_NAME)?.value);
}
