"use client";

import { useEffect, useState, type ReactNode } from "react";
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
    <div className="grid content-start gap-1.5 border-t border-theme-border py-2.5">
      <dt className="text-theme-muted">{label}</dt>
      <dd className={`font-semibold tabular-nums ${tone}`}>{children}</dd>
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
  const requestedLtv = value > 0 ? Math.round((loan / value) * 100) : 0;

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
    <section className="border-t border-theme-border bg-theme-page-alt py-8 sm:py-10" aria-labelledby="finance-calculator-title">
      <div className="container">
        <p className="eyebrow">Indicative calculator</p>
        <h2 id="finance-calculator-title" className="display mt-2 text-3xl leading-tight text-theme-primary sm:text-4xl">Start with the numbers.</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-theme-secondary">
          Explore a simple loan-to-value illustration before speaking with the team. This is not a quote, an offer, or credit advice.
        </p>

        <div className="mt-5 grid overflow-hidden rounded-md border border-theme-border bg-theme-surface md:grid-cols-2">
          <div className="grid content-start gap-7 p-4 sm:p-6">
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
              <div className="grid grid-cols-6 gap-px rounded-sm border border-theme-border bg-theme-border">
                {termOptions.map((months) => (
                  <button
                    key={months}
                    type="button"
                    aria-pressed={term === months}
                    aria-label={`${months} months`}
                    onClick={() => setTerm(months)}
                    className={`focus-ring min-h-11 text-sm transition-colors ${
                      term === months
                        ? "bg-button font-semibold text-white"
                        : "bg-theme-surface text-theme-secondary hover:bg-theme-page-alt"
                    }`}
                  >
                    {months}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-theme-border md:border-l md:border-t-0">
            <div className="bg-button-hover px-4 py-3 text-white sm:px-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-sm text-white/90">Indicative loan-to-value</p>
                <p className="display text-4xl tabular-nums">{requestedLtv}%</p>
              </div>
              <div className="mt-2 h-0.5 bg-white/25" aria-hidden="true">
                <div
                  className="h-full bg-white transition-[width] duration-300 ease-out motion-reduce:transition-none"
                  style={{ width: `${Math.min(requestedLtv, 100)}%` }}
                />
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-x-4 px-4 pt-2 text-sm sm:px-6">
              <ResultRow label="Loan required">{formatCurrency(loan)}</ResultRow>
              <ResultRow label="Property value">{formatCurrency(value)}</ResultRow>
              <ResultRow label="Proposed term">{term} months</ResultRow>
              <ResultRow label="Interest rate (annual)">
                {calculation?.eligible && calculation.interestRate !== undefined
                  ? `${calculation.interestRate}% a year`
                  : isCalculating
                    ? "Checking"
                    : "Contact us for indicative terms."}
              </ResultRow>
              {calculation && (
                <>
                  <ResultRow label="Maximum LTV">{calculation.ltvPercentage}%</ResultRow>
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
            <div className="min-h-6 px-4 pb-2 text-xs text-theme-muted sm:px-6">
              {isCalculating && "Calculating with current lending rules..."}
              {!isCalculating && calculation?.reason === "REQUESTED_LOAN_EXCEEDS_MAXIMUM_LTV" && (
                <span className="text-legacy-red">Requested loan exceeds the maximum LTV.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
