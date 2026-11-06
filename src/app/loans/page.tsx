import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FinanceCalculator } from "@/components/loan/FinanceCalculator";
import { FinancialSpecialistsGrid } from "@/components/loan/FinancialSpecialistsGrid";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingSection, KeyFigures, editorialMainClass, editorialSectionClass } from "@/components/ui/Editorial";

export const metadata: Metadata = {
  title: "BSQ Finance",
  description: "Bridging, commercial debt, property development finance, and buy-to-let mortgages."
};

const loanMetrics = [
  {
    label: "Facility Size Range",
    value: "£100k – £100M+",
    caption: "Senior, mezzanine & structured equity"
  },
  {
    label: "Maximum LTV",
    value: "Up to 80%",
    caption: "Across prime residential & commercial assets"
  },
  {
    label: "Indicative Term Sheet",
    value: "24–48 hrs",
    caption: "Rapid preliminary terms issued directly"
  },
  {
    label: "Speed to Completion",
    value: "From 7 days",
    caption: "Fast-track execution when timing is critical"
  }
];

const consultationSteps = [
  "Define target loan size, security asset, and timing requirements",
  "Comprehensive security appraisal and capital structuring review",
  "Clear indicative terms and a guided pathway to drawdown"
];

export default function LoansPage() {
  return (
    <main className={editorialMainClass}>
      <div className="container pb-24">
        {/* Introduction */}
        <header className="max-w-4xl">
          <p className="eyebrow mb-5">Financial Services · Est. 2015</p>
          <h1 className="display text-4xl leading-[1.1] text-theme-primary sm:text-5xl lg:text-6xl">
            Finance structured exactly to your requirements.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-theme-secondary sm:text-lg">
            Tailor-made bridging finance, structured development lending, and mortgage solutions. Renowned for completing transactions fast and flexibly – the ideal solution for auction purchases, distressed sales, and time-critical funding needs.
          </p>
        </header>

        {/* Key terms */}
        <KeyFigures items={loanMetrics} />

        {/* First consultation */}
        <section className={`${editorialSectionClass} grid grid-cols-1 gap-8 lg:grid-cols-12`} aria-labelledby="first-consultation">
          <h2 id="first-consultation" className="display text-2xl text-theme-primary sm:text-3xl lg:col-span-4">
            Your First Consultation
          </h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {consultationSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-baseline gap-5 border-t border-theme-border py-4 text-sm leading-relaxed text-theme-secondary last:border-b sm:text-base"
              >
                <span className="text-xs font-semibold text-legacy-red">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Lending disciplines: Bridging, Commercial, Development, Buy-to-Let */}
        <FinancialSpecialistsGrid />

        {/* Indicative calculator */}
        <FinanceCalculator />

        {/* Next step */}
        <ClosingSection
          title="Ready to structure your facility?"
          description="Submit your project details via our streamlined 3-step loan application process."
        >
          <ButtonLink href="/loan-application" className="justify-center">
            Begin Loan Application <ArrowRight size={18} />
          </ButtonLink>
        </ClosingSection>
      </div>
    </main>
  );
}
