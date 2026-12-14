import "./globals.css";
import Header from "@/components/Header";

export const metadata = { title: "Trips Auth Demo", description: "Next.js authentication assignment" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
