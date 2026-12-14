import { SignJWT, jwtVerify } from "jose";
import type { Role } from "@/data/users";

export const COOKIE_NAME = "session";
export const SESSION_SECONDS = 60 * 30; // 30 minutes

export interface SessionPayload {
  sub: string;
  name: string;
  role: Role;
  mfa: boolean; // true once the 6-digit step is done
  attempts: number; // wrong MFA codes so far
  exp?: number;
}

function key() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set. Copy .env.example to .env.local");
  return new TextEncoder().encode(secret);
}

export async function signSession(p: Omit<SessionPayload, "exp">) {
  return new SignJWT({ name: p.name, role: p.role, mfa: p.mfa, attempts: p.attempts })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(p.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(key());
}

export async function verifySession(token?: string): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    return {
      sub: String(payload.sub),
      name: String(payload.name),
      role: payload.role as Role,
      mfa: Boolean(payload.mfa),
      attempts: Number(payload.attempts ?? 0),
      exp: payload.exp,
    };
  } catch {
    return null; // bad signature or expired
  }
}

export const cookieOptions = {
  httpOnly: true, // JavaScript cannot read it (blocks XSS theft)
  secure: process.env.NODE_ENV === "production", // HTTPS only in production
  sameSite: "lax" as const, // blocks most CSRF
  path: "/",
  maxAge: SESSION_SECONDS,
};
