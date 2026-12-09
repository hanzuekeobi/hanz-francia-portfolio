import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ModeProvider } from "@/context/ModeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hanz Kirby R. Francia — Computer Engineering Senior & Visual Storyteller",
  description:
    "Personal portfolio of Hanz Kirby R. Francia showcasing geospatial machine learning, Java and full-stack software development, hardware prototypes, HNZ Visuals photojournalism, video editing, and editorial layout design.",
  openGraph: {
    title: "Hanz Kirby R. Francia — Computer Engineering Senior • Visual Storyteller",
    description:
      "Dual-discipline editorial studio bridging Computer Engineering systems and Visual Media storytelling.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-mode="all" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-clip antialiased selection:bg-sky-200 selection:text-slate-950">
        {/* Static cross-fading daylight atmosphere layers */}
        <div className="atmosphere-backdrop" aria-hidden="true">
          <div className="atmosphere-layer atmosphere-all" />
          <div className="atmosphere-layer atmosphere-engineering" />
          <div className="atmosphere-layer atmosphere-creative" />
        </div>

        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  );
}
