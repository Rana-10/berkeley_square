import { HeroSection } from "@/components/sections/HeroSection";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingSection, KeyFigures, SectionIntro, TextLink } from "@/components/ui/Editorial";
import { company } from "@/data/company";
import styles from "./page-hero.module.css";

const keyFigures = [
  { label: "Established", value: String(company.establishedYear), caption: "Serving clients from London for over a decade." },
  { label: "Headquarters", value: "Mayfair", caption: "Berkeley Square House, London W1J 6BD." },
  { label: "Global offices", value: String(company.globalHubs.length), caption: "Across the UK, Middle East, Europe, the USA and Asia." },
  { label: "Get in touch", value: "Direct", caption: `Call ${company.phoneDisplay} or email ${company.email}.` }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-theme-page">
      <HeroSection />

      <div className="container pb-20 pt-14 lg:pb-28 lg:pt-20">
        <SectionIntro
          eyebrow="About the firm"
          title="A London firm with a global reach."
          description={company.slogan}
        />
        <KeyFigures items={keyFigures} className={styles.metrics} />

        <section className="mt-16 grid gap-6 border-t border-theme-border pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl lg:col-span-5">Our leadership</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-relaxed text-theme-secondary">
              Berkeley Square Capital is led by experienced professionals in investment, capital raising and international business.
            </p>
            <div className="mt-4">
              <TextLink href="/about">Meet the team</TextLink>
            </div>
          </div>
        </section>

        <ClosingSection
          eyebrow="Speak to us"
          title="Start a conversation."
          description="Book an appointment or contact our London office and a member of the team will be in touch."
        >
          <ButtonLink href="/appointment" className="justify-center">
            Book an appointment
          </ButtonLink>
          <TextLink href="/contact">Contact us</TextLink>
        </ClosingSection>
      </div>
    </main>
  );
}
