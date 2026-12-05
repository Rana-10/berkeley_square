import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/gallery/BeforeAfterSlider";
import { ButtonLink } from "@/components/ui/Button";
import {
  DashList,
  KeyFigures,
  SectionIntro,
  TextLink
} from "@/components/ui/Editorial";
import styles from "../service-page.module.css";

export const metadata: Metadata = {
  title: "Asset & Portfolio Management",
  description: "End-to-end property stewardship, tenancy administration, regulatory compliance, and strategic portfolio yield enhancement by Berkeley Square Capital."
};

const assetMetrics = [
  {
    label: "Rent Collection Rate",
    value: "99.4%",
    caption: "Automated institutional accounting"
  },
  {
    label: "Tenant Turnaround",
    value: "< 14 Days",
    caption: "Minimised vacancy & void periods"
  },
  {
    label: "Statutory Compliance",
    value: "100%",
    caption: "Gas, fire, EPC & safety sign-off"
  },
  {
    label: "Client Advisory Desk",
    value: "24 / 7",
    caption: "Dedicated London property managers"
  }
];

const coreServices = [
  {
    title: "Rental & Tenancy Management",
    description:
      "Comprehensive day-to-day stewardship designed to safeguard rental cash flow, protect prime asset condition, and ensure flawless statutory compliance.",
    capabilities: [
      "Vigorous corporate & private tenant vetting",
      "Automated rent collection & monthly client accounting",
      "24/7 reactive maintenance & approved contractor governance",
      "Full UK & international regulatory compliance certification"
    ]
  },
  {
    title: "Portfolio Strategy & Yield Enhancement",
    description:
      "Strategic advisory, yield benchmarking, asset repositioning, and capital enhancement for single and multi-market prime real estate holdings.",
    capabilities: [
      "Cross-border multi-asset performance reviews",
      "Yield optimisation & void period reduction",
      "Value-add refurbishment & repositioning strategies",
      "Long-term capital creation & structured exit planning"
    ]
  }
];

const managementPhases = [
  {
    phase: "Phase 01",
    title: "Diagnostic & Asset Audit",
    text: "Comprehensive physical condition assessment, tenancy health check, lease review, and baseline yield benchmarking."
  },
  {
    phase: "Phase 02",
    title: "Active Stewardship",
    text: "Dedicated London property manager assigned to handle tenant onboarding, proactive maintenance, and transparent financial reporting."
  },
  {
    phase: "Phase 03",
    title: "Capital Growth & Optimisation",
    text: "Targeted capital expenditure, periodic refurbishment, rent reviews, and long-term asset value enhancement."
  }
];

export default function ConstructionPage() {
  return (
    <main className={`${styles.assetPage} bg-theme-surface pt-[var(--office-header-height)] lining-nums`}>
      <header className={styles.hero}>
        <Image src="/images/editorial/assets.webp" alt="" fill priority unoptimized className={styles.heroImage} />
        <div className="container relative py-5 sm:py-7 lg:py-8">
          <p className={styles.heroLabel}>Asset &amp; Portfolio Management</p>
          <h1 className="display mt-2.5 max-w-[27ch] text-[1.95rem] leading-[1.08] sm:text-4xl lg:text-5xl">
            Active stewardship. Sustained capital growth.
          </h1>
          <p className="mt-2.5 max-w-[60ch] text-base leading-normal text-white/90">
            End-to-end tenancy operations, regulatory governance, and strategic portfolio rebalancing for private clients and institutional property owners across prime UK and international markets.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <ButtonLink href="/contact" variant="silver" className="border-white bg-none bg-white px-3 py-2 text-[#321820] shadow-none hover:bg-stone-100 hover:shadow-none sm:px-4">
              Consult Advisory Desk <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/appointment" variant="ghost" className="border border-white/50 px-3 py-2 text-white sm:px-4">
              Book Strategy Call
            </ButtonLink>
          </div>
        </div>
      </header>

      <div className="border-b border-theme-border">
        <div className="container">
          <KeyFigures items={assetMetrics} className={styles.metrics} />
        </div>
      </div>

      <section className="container py-6 sm:py-8" aria-labelledby="asset-disciplines-title">
        <SectionIntro
          id="asset-disciplines-title"
          eyebrow="Core Disciplines"
          title="Integrated Property Solutions"
          description="From day-to-day tenant care to long-term cross-border portfolio expansion, our Mayfair desk provides complete operational accountability."
        />
        <div className="mt-4 border-t-2 border-button">
          {coreServices.map((service) => (
            <article key={service.title} className="grid gap-3 border-b border-theme-border py-4 md:grid-cols-2 md:gap-6">
              <div>
                <h3 className="display text-xl leading-tight text-theme-primary sm:text-2xl">{service.title}</h3>
                <p className="mt-1.5 text-base leading-normal text-theme-secondary">{service.description}</p>
              </div>
              <div className="[&_ul]:mt-2 [&_ul]:space-y-1.5">
                <h4 className="text-sm font-semibold text-button">Key Capabilities</h4>
                <DashList items={service.capabilities} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <BeforeAfterSlider />

      <section className="container py-6 sm:py-8" aria-labelledby="asset-governance-title">
        <SectionIntro
          id="asset-governance-title"
          eyebrow="Execution Methodology"
          title="3-Stage Governance Framework"
          description="A visible route from asset onboarding through to yield maximisation and long-term value preservation."
        />
        <ol className="mt-4 grid md:grid-cols-3 md:gap-5">
          {managementPhases.map((phase) => (
            <li
              key={phase.title}
              className="border-t border-theme-border py-3"
            >
              <p className="text-xs font-semibold text-button">{phase.phase}</p>
              <h3 className="display mt-1.5 text-xl leading-tight text-theme-primary">{phase.title}</h3>
              <p className="mt-1.5 text-base leading-normal text-theme-secondary">{phase.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t-2 border-button bg-theme-page-alt py-6 sm:py-8" aria-labelledby="asset-appraisal-title">
        <div className="container flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="max-w-xl">
            <SectionIntro
              id="asset-appraisal-title"
              eyebrow="Portfolio Appraisal"
              title="Seeking active management for your property portfolio?"
              description="Connect with our Mayfair asset management team for a complimentary portfolio health check, compliance review, and yield analysis."
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <ButtonLink href="/contact">
              Contact Asset Desk <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <TextLink href="/appointment">Book Consultation</TextLink>
          </div>
        </div>
      </section>
    </main>
  );
}
