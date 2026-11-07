import { DivisionCards } from "@/components/cards/DivisionCard";
import { TenDayCompletionTimeline } from "@/components/sections/TenDayCompletionTimeline";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeFinanceHighlights } from "@/components/sections/HomeFinanceHighlights";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TargetClientsSection } from "@/components/sections/TargetClientsSection";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      {/* 1. Cinematic Scroll-Driven Architectural Hero (Works in Dark & Light modes) */}
      <HeroSection />

      {/* 2. Three Integrated Divisions (Rich Off-White / Contrast in Light Mode) */}
      <section className="relative pt-8 pb-16 overflow-hidden [html.light_&]:bg-[#FAF8F5]">
        {/* Ambient Color Accents Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] overflow-hidden -z-10"
        >
          <div className="absolute top-8 left-10 w-96 h-96 rounded-full bg-gradient-to-br from-red-600/10 via-rose-500/5 to-transparent blur-3xl [html.light_&]:from-red-600/8" />
          <div className="absolute top-24 right-10 w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-amber-600/10 via-red-500/5 to-transparent blur-3xl [html.light_&]:from-amber-600/8" />
        </div>
        <div className="container">
          <SectionHeading
            eyebrow="Specialist Divisions"
            title="Finance, property and asset management under one roof."
            description="End-to-end expertise delivering bespoke financial engineering and institutional prime real estate advisory."
          />
          <DivisionCards />
        </div>
      </section>

      {/* Finance headline terms */}
      <HomeFinanceHighlights />

      {/* 3. Primary Target Client Profiles (Subtle Warm Cream with Red Accents) */}
      <TargetClientsSection />

      {/* 4. Why Choose Us (Distinct Warm Stone / Greige in Light Mode) */}
      <WhyChooseUs />

      {/* 5. Client Journey Timeline (Authority Dark High-Contrast) */}
      <TenDayCompletionTimeline />
    </main>
  );
}
