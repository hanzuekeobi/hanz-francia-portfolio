import { CredentialsLedger } from "@/components/CredentialsLedger";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { WorkShowcase } from "@/components/WorkShowcase";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0F172A] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to selected work
      </a>

      <Navbar />

      <main>
        <Hero />
        <WorkShowcase />
        <CredentialsLedger />
      </main>

      <Footer />
    </div>
  );
}
