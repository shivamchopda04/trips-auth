import "./globals.css";
import Header from "@/components/Header";
import AutoLogout from "@/components/AutoLogout";
import { getSession } from "@/lib/auth";

export const metadata = { title: "Trips Auth Demo", description: "Next.js authentication assignment" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSession();
  return (
    <html lang="en">
      <body>
        <Header />
        {s?.mfa && <AutoLogout />}
        <main>{children}</main>
      </body>
    </html>
  );
}
