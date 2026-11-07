"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileSearch,
  Handshake,
  Landmark,
  Layers,
  Scale,
  Send,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { clientJourney } from "@/data/company";

export function TenDayCompletionTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  const currentStage = clientJourney[activeStep];
  const Icon = currentStage.icon;

  return (
    <section className="relative py-20 select-none overflow-hidden border-y border-white/10 [html.light_&]:border-[#C8D5E0] bg-[#101820] [html.light_&]:bg-[#EAF0F5]">
      {/* Background Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-sky-500/10 opacity-70 [html.light_&]:bg-sky-500/10 blur-3xl"
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 px-4">
          <p className="eyebrow mb-2">How it works</p>
          <h2 className="display text-2xl sm:text-3xl text-white [html.light_&]:text-[#181818] font-bold leading-tight">
            From first enquiry to ongoing partnership.
          </h2>
          <p className="mt-3 text-sm text-slate-300 [html.light_&]:text-[#4A4844] max-w-2xl mx-auto">
            Five clear steps, from first conversation to long-term support.
          </p>
        </div>

        {/* Interactive Track Bar */}
        <div className="mb-12">
          {/* Timeline Node Selector */}
          <div className="grid grid-cols-2 border-y border-white/15 sm:grid-cols-5 [html.light_&]:border-[#C4D1DC]">
            {clientJourney.map((stage, idx) => {
              const isSelected = activeStep === idx;
              const isPassed = activeStep > idx;

              return (
                <button
                  key={stage.title}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative flex flex-col items-start border-b p-4 text-left transition-colors duration-300 last:col-span-2 sm:last:col-span-1 sm:border-b-0 ${
                    isSelected
                      ? "border-[#78B6DE] bg-sky-400/[0.08] [html.light_&]:border-[#2E6690] [html.light_&]:bg-sky-700/[0.05]"
                      : isPassed
                      ? "border-white/15 [html.light_&]:border-[#D8D3C8] hover:text-[#78B6DE] [html.light_&]:hover:text-[#2E6690]"
                      : "border-white/10 [html.light_&]:border-[#D8E3EC] hover:text-[#78B6DE] [html.light_&]:hover:text-[#2E6690]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#78B6DE] [html.light_&]:text-[#2E6690]">
                      0{stage.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-all ${
                        isSelected
                          ? "bg-[#78B6DE] shadow-[0_0_8px_#78B6DE] [html.light_&]:bg-[#2E6690]"
                          : isPassed
                          ? "bg-white/40 [html.light_&]:bg-black/30"
                          : "bg-white/15 [html.light_&]:bg-black/10"
                      }`}
                    />
                  </div>

                  <p className="mt-2.5 font-bold text-xs text-white [html.light_&]:text-[#181818] leading-tight">
                    {stage.title}
                  </p>

                  <span className="mt-1 font-mono text-[10px] text-slate-400 [html.light_&]:text-[#666460] block w-full">
                    {stage.timeframe}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Detail Showcase Stage */}
        <div className="grid gap-8 items-stretch">
          {/* Selected step detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between border-b border-white/15 py-8 sm:py-10 [html.light_&]:border-[#CFC5B8]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 [html.light_&]:border-[#D8E3EC] pb-6">
                    <div className="flex items-center gap-4">
                  <div className="text-[#78B6DE] [html.light_&]:text-[#2E6690]">
                        <Icon size={24} />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-[#78B6DE] [html.light_&]:text-[#2E6690] font-bold uppercase tracking-wider">
                          Stage 0{currentStage.step} of 0{clientJourney.length}
                        </span>
                        <h3 className="display text-2xl sm:text-3xl md:text-4xl text-white [html.light_&]:text-[#181818] font-bold mt-0.5">
                          {currentStage.title}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#78B6DE] [html.light_&]:text-[#2E6690]">
                      {currentStage.timeframe}
                    </span>
                  </div>

                  <p className="mt-6 text-sm sm:text-base md:text-lg leading-relaxed text-slate-200 [html.light_&]:text-[#33312E]">
                    {currentStage.summary}
                  </p>

                  {/* Key Actions & Deliverables */}
                  <div className="mt-8">
                    <p className="eyebrow mb-3">Core Stage Actions</p>
                    <div className="grid border-t border-white/15 sm:grid-cols-3 sm:divide-x sm:divide-white/15 [html.light_&]:border-[#CFC5B8] [html.light_&]:sm:divide-[#CFC5B8]">
                      {currentStage.actions.map((act) => (
                        <div
                          key={act}
                          className="flex items-start gap-2.5 border-b border-white/15 py-3 pr-4 text-sm text-slate-300 [html.light_&]:border-[#CFC5B8] [html.light_&]:text-[#4A4844] sm:border-b-0 sm:py-4 sm:pl-4 first:sm:pl-0"
                        >
                      <CheckCircle2 size={14} className="text-[#78B6DE] [html.light_&]:text-[#2E6690] shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step Controls */}
                <div className="mt-10 flex items-center justify-between border-t border-white/10 [html.light_&]:border-[#D8E3EC] pt-6">
                  <button
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                    className="min-h-[44px] py-2 text-xs font-bold uppercase tracking-wider text-slate-400 [html.light_&]:text-[#666460] hover:text-white [html.light_&]:hover:text-black disabled:opacity-30 transition-colors"
                  >
                    ← Previous Stage
                  </button>

                  <div className="flex items-center gap-1.5">
                    {clientJourney.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all ${
                          activeStep === i ? "w-6 bg-[#78B6DE] [html.light_&]:bg-[#2E6690]" : "w-1.5 bg-white/20 [html.light_&]:bg-black/20"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    disabled={activeStep === clientJourney.length - 1}
                    onClick={() => setActiveStep((prev) => Math.min(clientJourney.length - 1, prev + 1))}
                    className="min-h-[44px] py-2 text-xs font-bold uppercase tracking-wider text-[#78B6DE] [html.light_&]:text-[#2E6690] hover:text-white [html.light_&]:hover:text-black disabled:opacity-30 transition-colors"
                  >
                    Next Stage →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/loan-application" className="px-8 text-xs uppercase font-bold">
            Start Your Journey <ArrowRight size={14} />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
