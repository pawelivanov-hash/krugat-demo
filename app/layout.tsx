import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krugat Demo",
  description: "Demo app routes scaffolded with Next.js App Router",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <main className="mx-auto max-w-4xl px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
