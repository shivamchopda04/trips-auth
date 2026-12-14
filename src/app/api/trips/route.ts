import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { listTripsFor } from "@/data/trips";

// Layer 3: every data call checks the session on the server.
export async function GET() {
  const s = await getSession();
  if (!s || !s.mfa) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ trips: listTripsFor(s) });
}
