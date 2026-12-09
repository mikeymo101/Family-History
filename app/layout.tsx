import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amedeo Family History",
  description: "Private family history: the Amedeo, Linden, Sinnema and Walker lines.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-20 border-b border-rule bg-bg/95 backdrop-blur">
          <nav className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3 font-sans text-sm">
            <Link href="/" className="mr-auto font-serif text-base font-bold text-accent">
              Amedeo Family
            </Link>
            <Link href="/stories">Stories</Link>
            <Link href="/people">People</Link>
            <Link href="/search">Search</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl px-4 pb-16 pt-4">{children}</main>
      </body>
    </html>
  );
}
