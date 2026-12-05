import { DivisionCards } from "@/components/cards/DivisionCard";
import { TenDayCompletionTimeline } from "@/components/sections/TenDayCompletionTimeline";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeFinanceHighlights } from "@/components/sections/HomeFinanceHighlights";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TargetClientsSection } from "@/components/sections/TargetClientsSection";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <HeroSection />
      <section id="divisions" className="division-section">
        <div className="container">
          <div className="division-intro">
            <p className="eyebrow">Specialist Divisions</p>
            <h2 className="display">Finance, property and asset management under one roof.</h2>
            <p className="division-summary">End-to-end expertise delivering bespoke financial engineering and institutional prime real estate advisory.</p>
          </div>
          <DivisionCards />
        </div>
      </section>

      <HomeFinanceHighlights />

      <TargetClientsSection />

      <WhyChooseUs />

      <TenDayCompletionTimeline />
    </main>
  );
}
