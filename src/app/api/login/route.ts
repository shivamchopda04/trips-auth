import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findUserByEmail } from "@/data/users";
import { loginSchema } from "@/lib/schemas";
import { COOKIE_NAME, cookieOptions, signSession } from "@/lib/session";

export async function POST(req: Request) {
  const parsed = loginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const { email, password } = parsed.data;

  // Same message for unknown email and wrong password (no user enumeration)
  const user = findUserByEmail(email);
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !ok) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  // Password is correct, but MFA is still pending (mfa: false)
  const token = await signSession({
    sub: user.id,
    name: user.name,
    role: user.role,
    mfa: false,
    attempts: 0,
  });
  const res = NextResponse.json({ ok: true, mfaRequired: true });
  res.cookies.set(COOKIE_NAME, token, cookieOptions);
  return res;
}
