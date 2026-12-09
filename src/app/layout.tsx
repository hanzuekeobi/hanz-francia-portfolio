import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hanz Kirby R. Francia — Computer Engineering & Visual Media",
  description:
    "Dual-world portfolio of Hanz Kirby R. Francia: Minimalist Computer Engineering systems and HNZ Studio OS creative showcase.",
  openGraph: {
    title: "Hanz Kirby R. Francia — Engineering & Creatives",
    description:
      "Computer Engineering Senior & Visual Storyteller from Quezon Province, Philippines.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700&family=Caveat:wght@500;600&family=Courier+Prime:wght@400;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-sky-200 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
