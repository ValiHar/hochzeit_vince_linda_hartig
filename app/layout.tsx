import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "400 700",
  variable: "--type-sans",
});

const display = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--type-display",
});

export const metadata: Metadata = {
  title: "Linda & Vincent heiraten",
  description: "Unsere Hochzeit. Hier findet ihr den Ablauf, unser Hochzeitsteam und die Rückmeldung.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={`${sans.variable} ${display.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
