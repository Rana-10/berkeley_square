"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { clientJourney } from "@/data/company";

export function TenDayCompletionTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStage = clientJourney[activeStep];
  const Icon = currentStage.icon;

  return (
    <section className="bg-theme-surface py-8 sm:py-12" aria-labelledby="client-journey-title">
      <div className="container">
        <header className="mb-4 max-w-2xl">
          <p className="eyebrow text-button">How it works</p>
          <h2 id="client-journey-title" className="display mt-2 text-3xl leading-tight sm:text-4xl">
            From first enquiry to ongoing partnership.
          </h2>
          <p className="mt-2 text-base text-theme-secondary">
            Five clear steps, from first conversation to long-term support.
          </p>
        </header>

        <ol className="grid grid-cols-2 gap-px border border-theme-border bg-theme-border sm:grid-cols-5">
          {clientJourney.map((stage, index) => {
            const isSelected = activeStep === index;
            return (
              <li key={stage.step} className="min-w-0 last:col-span-2 sm:last:col-span-1">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="client-journey-details"
                  onClick={() => setActiveStep(index)}
                  className={`focus-ring flex h-full min-h-12 w-full items-start gap-2 px-2.5 py-2.5 text-left text-sm transition-colors focus-visible:relative focus-visible:z-10 sm:px-3 ${
                    isSelected ? "bg-button text-white" : "bg-theme-surface text-theme-primary hover:bg-theme-page-alt"
                  }`}
                >
                  <span className={`shrink-0 font-semibold tabular-nums ${isSelected ? "text-white" : "text-button"}`}>
                    {String(stage.step).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-tight">{stage.title}</span>
                    <span className={`mt-1 block text-xs leading-tight ${isSelected ? "text-white/90" : "text-theme-secondary"}`}>
                      {stage.timeframe}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div id="client-journey-details" aria-live="polite" className="grid gap-4 border-x border-b border-theme-border bg-theme-page-alt p-4 md:grid-cols-2 md:gap-6 md:p-5">
          <div>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-button">
              <Icon size={17} aria-hidden="true" />
              <span>Stage {String(currentStage.step).padStart(2, "0")} of {String(clientJourney.length).padStart(2, "0")}</span>
              <span aria-hidden="true">·</span>
              <span>{currentStage.timeframe}</span>
            </p>
            <h3 className="display mt-2 text-2xl leading-tight text-theme-primary">{currentStage.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-theme-secondary">{currentStage.summary}</p>
          </div>
          <div className="border-t border-theme-border pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <h4 className="eyebrow text-button">Core Stage Actions</h4>
            <ul className="mt-2 space-y-2 text-sm text-theme-secondary">
              {currentStage.actions.map((action) => (
                <li key={action} className="flex items-start gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-button" aria-hidden="true" />
                  {action}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((previous) => Math.max(0, previous - 1))}
              className="focus-ring inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-button hover:text-button-hover disabled:opacity-40"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Previous Stage
            </button>
            <button
              type="button"
              disabled={activeStep === clientJourney.length - 1}
              onClick={() => setActiveStep((previous) => Math.min(clientJourney.length - 1, previous + 1))}
              className="focus-ring inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-button hover:text-button-hover disabled:opacity-40"
            >
              Next Stage <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <ButtonLink href="/loan-application" className="px-4 py-2">
            Start Your Journey <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
