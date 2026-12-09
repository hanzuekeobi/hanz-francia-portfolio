import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { ModeProvider } from "@/context/ModeContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hanz Kirby R. Francia — Computer Engineering Senior & Visual Storyteller",
  description:
    "Personal portfolio of Hanz Kirby R. Francia showcasing geospatial machine learning, Java and full-stack software development, hardware prototypes, HNZ Visuals photojournalism, video editing, and editorial layout design.",
  openGraph: {
    title: "Hanz Kirby R. Francia — Computer Engineering Senior • Visual Storyteller",
    description:
      "Dual-discipline portfolio bridging Computer Engineering systems and Visual Media storytelling.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-mode="all"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-sky-200 selection:text-slate-950">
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
