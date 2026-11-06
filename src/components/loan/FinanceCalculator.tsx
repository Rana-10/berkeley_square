"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { RangeSlider } from "@/components/ui/RangeSlider";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);

const termOptions = [3, 6, 9, 12, 18, 24];

type LoanCalculationResponse = {
  eligible: boolean;
  propertyValue: number;
  requestedLoanAmount: number;
  maximumLoanAmount: number;
  ltvPercentage: number;
  interestRate?: number;
  interestType?: string;
  loanDuration: number;
  durationUnit: "MONTHS" | "YEARS";
  numberOfPayments?: number;
  monthlyPayment?: number;
  totalRepayment?: number;
  totalInterest?: number;
  reason?: string;
};

function ResultRow({ label, children, tone = "text-theme-primary" }: { label: string; children: ReactNode; tone?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-theme-border py-3">
      <dt className="text-theme-muted">{label}</dt>
      <dd className={`text-right font-semibold ${tone}`}>{children}</dd>
    </div>
  );
}

export function FinanceCalculator() {
  const [loan, setLoan] = useState(250000);
  const [value, setValue] = useState(400000);
  const [term, setTerm] = useState(12);
  const [calculation, setCalculation] = useState<LoanCalculationResponse | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationError, setCalculationError] = useState<string | null>(null);
  const displayedLtv = calculation?.ltvPercentage ?? (value > 0 ? Math.round((loan / value) * 100) : 0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setIsCalculating(true);
      setCalculationError(null);

      try {
        const response = await fetch("/api/loans/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            propertyValue: value,
            requestedLoanAmount: loan,
            loanDuration: term,
            durationUnit: "MONTHS",
          }),
          signal: controller.signal,
        });
        const payload = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(payload?.code ?? payload?.error ?? "Unable to calculate this loan.");
        }

        setCalculation(payload);
      } catch (error) {
        if (controller.signal.aborted) return;
        setCalculation(null);
        setCalculationError(error instanceof Error ? error.message : "Unable to calculate this loan.");
      } finally {
        if (!controller.signal.aborted) {
          setIsCalculating(false);
        }
      }
    }, 350);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [loan, value, term]);

  return (
    <Reveal className="mt-20 border-t border-theme-primary pt-10 lg:mt-28 lg:pt-14">
      <p className="eyebrow">Indicative calculator</p>
      <h2 className="display mt-4 text-3xl leading-tight text-theme-primary sm:text-4xl">Start with the numbers.</h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-theme-secondary sm:text-base">
        Explore a simple loan-to-value illustration before speaking with the team. This is not a quote, an offer, or credit advice.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="grid gap-10 lg:col-span-6">
          <RangeSlider
            label="Loan amount"
            value={loan}
            min={50000}
            max={2000000}
            step={10000}
            onChange={setLoan}
            format={formatCurrency}
          />
          <RangeSlider
            label="Property value"
            value={value}
            min={75000}
            max={4000000}
            step={25000}
            onChange={setValue}
            format={formatCurrency}
          />

          <div className="grid gap-2">
            <span className="text-sm font-medium text-theme-secondary">Term (months)</span>
            <div className="grid grid-cols-6 border-b border-theme-border">
              {termOptions.map((months) => (
                <button
                  key={months}
                  type="button"
                  aria-pressed={term === months}
                  aria-label={`${months} months`}
                  onClick={() => setTerm(months)}
                  className={`focus-ring -mb-px min-h-11 border-b-2 text-sm transition-colors ${
                    term === months
                      ? "border-legacy-red font-semibold text-theme-primary"
                      : "border-transparent text-theme-muted hover:text-theme-primary"
                  }`}
                >
                  {months}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <p className="text-sm text-theme-muted">Indicative loan-to-value</p>
          <p className="display mt-1 text-6xl text-theme-primary">{displayedLtv}%</p>
          <div className="mt-5 h-0.5 bg-theme-border" aria-hidden="true">
            <div
              className="h-full bg-legacy-red transition-[width] duration-300 ease-out"
              style={{ width: `${Math.min(displayedLtv, 100)}%` }}
            />
          </div>

          <dl className="mt-6 text-sm">
            <ResultRow label="Loan required">{formatCurrency(loan)}</ResultRow>
            <ResultRow label="Property value">{formatCurrency(value)}</ResultRow>
            <ResultRow label="Proposed term">{term} months</ResultRow>
            <ResultRow label="Interest rate">
              {calculation?.eligible && calculation.interestRate !== undefined
                ? `${calculation.interestRate}%`
                : isCalculating
                  ? "Checking"
                  : "Not available"}
            </ResultRow>
            {calculation && (
              <>
                <ResultRow label="Maximum loan">{formatCurrency(calculation.maximumLoanAmount)}</ResultRow>
                <ResultRow
                  label="Eligibility"
                  tone={calculation.eligible ? "text-theme-primary" : "text-legacy-red"}
                >
                  {calculation.eligible ? "Eligible" : "Not eligible"}
                </ResultRow>
                {calculation.eligible && (
                  <>
                    <ResultRow label="Monthly payment">{formatCurrency(calculation.monthlyPayment ?? 0)}</ResultRow>
                    <ResultRow label="Total repayment">{formatCurrency(calculation.totalRepayment ?? 0)}</ResultRow>
                    <ResultRow label="Total interest">{formatCurrency(calculation.totalInterest ?? 0)}</ResultRow>
                  </>
                )}
              </>
            )}
          </dl>
          <div className="min-h-5 border-t border-theme-border pt-3 text-xs text-theme-muted">
            {isCalculating && "Calculating with current lending rules..."}
            {!isCalculating && calculationError && (
              <span className="text-legacy-red">
                {calculationError === "NO_APPLICABLE_LTV_RULE" || calculationError === "NO_APPLICABLE_INTEREST_RULE"
                  ? "Calculator rules are not configured yet."
                  : calculationError}
              </span>
            )}
            {!isCalculating && calculation?.reason === "REQUESTED_LOAN_EXCEEDS_MAXIMUM_LTV" && (
              <span className="text-legacy-red">Requested loan exceeds the configured maximum LTV.</span>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
