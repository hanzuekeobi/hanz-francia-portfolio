import type { Metadata } from "next";
import { CreativesDeskWorld } from "@/components/creatives/CreativesDeskWorld";

export const metadata: Metadata = {
  title: "Hanz Kirby R. Francia — HNZ Studio OS",
  description:
    "Interactive daylight creative studio showcasing HNZ Visuals photography, commissioned video reels, and The Spark SLSU layout spreads.",
};

export default function CreativesPage() {
  return <CreativesDeskWorld />;
}
