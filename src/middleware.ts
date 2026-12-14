import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifySession } from "@/lib/session";
import { allowedRoles } from "@/lib/access";

// Layer 2: route check BEFORE the page loads.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await verifySession(req.cookies.get(COOKIE_NAME)?.value);

  // Not logged in (or token invalid/expired) -> /login, remember where they wanted to go
  if (!session) {
    const url = new URL("/login", req.url);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Password OK but MFA not done yet
  if (pathname !== "/mfa" && !session.mfa) {
    const url = new URL("/mfa", req.url);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Already fully signed in, no need for the MFA screen
  if (pathname === "/mfa" && session.mfa) {
    return NextResponse.redirect(new URL("/my-trips", req.url));
  }

  // Wrong role -> 403 page (role comes from the VERIFIED token, never the browser)
  const roles = allowedRoles(pathname);
  if (roles && !roles.includes(session.role)) {
    return NextResponse.rewrite(new URL("/forbidden", req.url), { status: 403 });
  }

  return NextResponse.next();
}

export const config = { matcher: ["/my-trips/:path*", "/agent/:path*", "/admin/:path*", "/mfa"] };
