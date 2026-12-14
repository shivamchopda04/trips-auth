import Link from "next/link";
import { getSession } from "@/lib/auth";

export default async function Home() {
  const s = await getSession();
  return (
    <div className="card">
      <h1>Trips Auth Demo</h1>
      {s?.mfa ? (
        <p>Welcome back, {s.name}. Go to <Link href="/my-trips">My Trips</Link>.</p>
      ) : (
        <p>You are not signed in. <Link href="/login">Login</Link> to continue.</p>
      )}
      <p>Demo accounts: traveller@example.com / traveller123, agent@example.com / agent123, admin@example.com / admin123. MFA code: 123456.</p>
    </div>
  );
}
