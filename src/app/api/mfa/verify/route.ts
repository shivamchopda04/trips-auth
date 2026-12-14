import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { COOKIE_NAME, cookieOptions, signSession } from "@/lib/session";

const MOCK_CODE = "123456";
const MAX_ATTEMPTS = 3;

export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Please log in again" }, { status: 401 });

  const body = z.object({ code: z.string().regex(/^\d{6}$/) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Enter 6 digits" }, { status: 400 });

  if (body.data.code === MOCK_CODE) {
    const token = await signSession({ sub: s.sub, name: s.name, role: s.role, mfa: true, attempts: 0 });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE_NAME, token, cookieOptions);
    return res;
  }

  const attempts = s.attempts + 1;
  if (attempts >= MAX_ATTEMPTS) {
    const res = NextResponse.json({ error: "Too many attempts. Please log in again.", locked: true }, { status: 429 });
    res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
    return res;
  }
  const token = await signSession({ sub: s.sub, name: s.name, role: s.role, mfa: false, attempts });
  const res = NextResponse.json(
    { error: "Invalid code", attemptsLeft: MAX_ATTEMPTS - attempts },
    { status: 401 }
  );
  res.cookies.set(COOKIE_NAME, token, cookieOptions);
  return res;
}
