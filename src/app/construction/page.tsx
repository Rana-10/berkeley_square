import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/gallery/BeforeAfterSlider";
import { ButtonLink } from "@/components/ui/Button";
import {
  ClosingSection,
  DashList,
  EditorialRow,
  KeyFigures,
  SectionIntro,
  TextLink,
  editorialMainClass,
  editorialSectionClass
} from "@/components/ui/Editorial";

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
    <main className={editorialMainClass}>
      <div className="container pb-24">
        {/* Introduction */}
        <header className="max-w-4xl">
          <p className="eyebrow mb-5">Asset &amp; Portfolio Management</p>
          <h1 className="display text-4xl leading-[1.1] text-theme-primary sm:text-5xl lg:text-6xl">
            Active stewardship. Sustained capital growth.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-theme-secondary sm:text-lg">
            End-to-end tenancy operations, regulatory governance, and strategic portfolio rebalancing for private clients and institutional property owners across prime UK and international markets.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href="/contact" className="justify-center">
              Consult Advisory Desk <ArrowRight size={18} />
            </ButtonLink>
            <TextLink href="/appointment">Book Strategy Call</TextLink>
          </div>
        </header>

        {/* Key figures */}
        <KeyFigures items={assetMetrics} />

        {/* Core disciplines */}
        <section className={editorialSectionClass}>
          <SectionIntro
            eyebrow="Core Disciplines"
            title="Integrated Property Solutions"
            description="From day-to-day tenant care to long-term cross-border portfolio expansion, our Mayfair desk provides complete operational accountability."
          />
          <div className="mt-12 border-t border-theme-primary">
            {coreServices.map((service) => (
              <EditorialRow
                key={service.title}
                intro={
                  <>
                    <h3 className="display text-2xl leading-tight text-theme-primary sm:text-3xl">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-theme-secondary sm:text-base">{service.description}</p>
                  </>
                }
                details={
                  <>
                    <h4 className="text-sm font-semibold text-theme-primary">Key Capabilities</h4>
                    <DashList items={service.capabilities} />
                  </>
                }
              />
            ))}
          </div>
        </section>

        {/* Refurbishment comparison */}
        <BeforeAfterSlider />

        {/* Three-stage framework */}
        <section className={editorialSectionClass}>
          <SectionIntro
            eyebrow="Execution Methodology"
            title="3-Stage Governance Framework"
            description="A visible route from asset onboarding through to yield maximisation and long-term value preservation."
          />
          <ol className="mt-12 border-t border-theme-primary lg:grid lg:grid-cols-3">
            {managementPhases.map((phase, index) => (
              <li
                key={phase.title}
                className={`border-b border-theme-border py-8 lg:border-b-0 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0 ${index > 0 ? "lg:border-l" : ""}`}
              >
                <p className="text-xs font-semibold text-legacy-red">{phase.phase}</p>
                <h3 className="display mt-3 text-2xl leading-tight text-theme-primary">{phase.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-theme-secondary">{phase.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Next step */}
        <ClosingSection
          eyebrow="Portfolio Appraisal"
          title="Seeking active management for your property portfolio?"
          description="Connect with our Mayfair asset management team for a complimentary portfolio health check, compliance review, and yield analysis."
        >
          <ButtonLink href="/contact" className="justify-center">
            Contact Asset Desk <ArrowRight size={18} />
          </ButtonLink>
          <TextLink href="/appointment">Book Consultation</TextLink>
        </ClosingSection>
      </div>
    </main>
  );
}
