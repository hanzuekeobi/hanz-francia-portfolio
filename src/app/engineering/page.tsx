import type { Metadata } from "next";
import { EngineeringWorld } from "@/components/engineering/EngineeringWorld";

export const metadata: Metadata = {
  title: "Hanz Kirby R. Francia — Engineering",
  description:
    "Minimalist Computer Engineering portfolio: Geospatial ML, Java desktop systems, PHP/MySQL web apps, and embedded hardware.",
};

export default function EngineeringPage() {
  return <EngineeringWorld />;
}
