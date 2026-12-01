import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FinanceCalculator } from "@/components/loan/FinanceCalculator";
import { FinancialSpecialistsGrid } from "@/components/loan/FinancialSpecialistsGrid";
import { ButtonLink } from "@/components/ui/Button";
import { KeyFigures } from "@/components/ui/Editorial";
import styles from "../service-page.module.css";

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
    value: "14 days",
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
    <main className="bg-theme-surface pt-[var(--office-header-height)] lining-nums">
      <header className={styles.hero}>
        <Image
          src="/images/editorial/finance.webp"
          alt=""
          fill
          priority
          unoptimized
          className={styles.heroImage}
        />
        <div className="container relative py-8 sm:py-12 lg:py-14">
          <p className={styles.heroLabel}>Financial Services · Est. 2015</p>
          <h1 className="display mt-3 max-w-[18ch] text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Finance structured exactly to your requirements.
          </h1>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-white/90">
            Tailor-made bridging finance, structured development lending, and mortgage solutions. Renowned for completing transactions fast and flexibly – the ideal solution for auction purchases, distressed sales, and time-critical funding needs.
          </p>
        </div>
      </header>

      <div className="border-b border-theme-border">
        <div className="container">
          <KeyFigures items={loanMetrics} className={styles.metrics} />
        </div>
      </div>

      <section className="border-b border-theme-border bg-theme-page-alt py-7 lg:py-9" aria-labelledby="first-consultation">
        <div className="container">
          <h2 id="first-consultation" className="display text-2xl text-theme-primary sm:text-3xl">
            Your First Consultation
          </h2>
          <ol className="mt-4 grid md:grid-cols-3 md:gap-7">
            {consultationSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 border-t border-theme-border py-3 text-base leading-relaxed text-theme-secondary">
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-button text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinancialSpecialistsGrid />
      <FinanceCalculator />

      <section className="border-t-2 border-button py-8 sm:py-10" aria-labelledby="finance-application-title">
        <div className="container flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div>
            <h2 id="finance-application-title" className="display text-2xl leading-tight text-theme-primary sm:text-3xl">
              Ready to structure your facility?
            </h2>
            <p className="mt-2 text-base text-theme-secondary">
              Submit your project details via our streamlined 3-step loan application process.
            </p>
          </div>
          <ButtonLink href="/loan-application">
            Begin Loan Application <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
