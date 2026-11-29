"use client";

import Link from "next/link";
import { ArrowRight, Building2, TrendingUp, Zap } from "lucide-react";
import { SectionHeading } from "@/components/sections/SectionHeading";

const speedDetails = [
  { label: "Facility size", value: "£100k–£100M" },
  { label: "Indicative terms", value: "24–48 hours" },
  { label: "Completion", value: "14 days" },
  { label: "Security", value: "Second charge" }
];

export function HomeFinanceHighlights() {
  return (
    <section className="relative overflow-hidden py-20 lining-nums [html.light_&]:bg-[#FAF8F5] [html.dark_&]:bg-[#0d0d12] border-t border-[#E8E5DF] [html.dark_&]:border-white/10 sm:py-24">
      {/* Subtle ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-red-600/[0.03] blur-3xl -z-10 rounded-full"
      />

      <div className="container relative z-10">
        <SectionHeading
          eyebrow="Financial Services"
          title="Finance structured exactly to your requirements."
          className="mb-12 sm:mb-16"
        />

        {/* Executive 2-Column Balanced Financial Architecture */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Card 1: Speed & Agility (Featured Primary Structure) */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E4DFD4] bg-white p-7 shadow-[0_10px_30px_rgba(24,24,24,0.03)] transition-all duration-300 hover:border-legacy-red/40 hover:shadow-[0_20px_45px_rgba(24,24,24,0.07)] [html.dark_&]:border-white/10 [html.dark_&]:bg-[#121216] sm:p-9 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#E4DFD4] bg-[#FAF8F5] text-legacy-red transition-all duration-300 group-hover:border-legacy-red group-hover:bg-legacy-red group-hover:text-white [html.dark_&]:border-white/10 [html.dark_&]:bg-white/5">
                  <Zap size={20} />
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-legacy-red bg-legacy-red/5 border border-legacy-red/15 rounded-full px-3 py-1">
                  Fast Execution
                </span>
              </div>

              <h3 className="display mt-6 text-2xl font-semibold tracking-tight text-[#181818] [html.dark_&]:text-white sm:text-3xl">
                Speed &amp; Agility
              </h3>

              <dl className="mt-6 divide-y divide-[#EFECE6] border-y border-[#EFECE6] [html.dark_&]:divide-white/10 [html.dark_&]:border-white/10">
                {speedDetails.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3.5 text-sm sm:text-[15px]">
                    <dt className="text-[#706D68] [html.dark_&]:text-slate-400">{item.label}</dt>
                    <dd className="font-semibold text-[#181818] [html.dark_&]:text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          {/* Right Column: Balanced Stack for LTV & Unregulated Refinance */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Card 2: LTV */}
            <article className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-[#E4DFD4] bg-white p-7 shadow-[0_10px_30px_rgba(24,24,24,0.03)] transition-all duration-300 hover:border-legacy-red/40 hover:shadow-[0_20px_45px_rgba(24,24,24,0.07)] [html.dark_&]:border-white/10 [html.dark_&]:bg-[#121216] sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#E4DFD4] bg-[#FAF8F5] text-legacy-red transition-all duration-300 group-hover:border-legacy-red group-hover:bg-legacy-red group-hover:text-white [html.dark_&]:border-white/10 [html.dark_&]:bg-white/5">
                    <TrendingUp size={20} />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-legacy-red bg-legacy-red/5 border border-legacy-red/15 rounded-full px-3 py-1">
                    Leverage Advisory
                  </span>
                </div>

                <h3 className="display mt-5 text-2xl font-semibold tracking-tight text-[#181818] [html.dark_&]:text-white sm:text-3xl">
                  LTV
                </h3>
              </div>

              <dl className="mt-5 border-t border-[#EFECE6] pt-4 [html.dark_&]:border-white/10">
                <div className="flex items-center justify-between text-sm sm:text-[15px]">
                  <dt className="text-[#706D68] [html.dark_&]:text-slate-400">Facility size</dt>
                  <dd className="text-lg font-bold text-[#181818] [html.dark_&]:text-white sm:text-xl">
                    £250k–£100M
                  </dd>
                </div>
              </dl>
            </article>

            {/* Card 3: Unregulated Residential and Commercial Refinance */}
            <article className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-[#E4DFD4] bg-white p-7 shadow-[0_10px_30px_rgba(24,24,24,0.03)] transition-all duration-300 hover:border-legacy-red/40 hover:shadow-[0_20px_45px_rgba(24,24,24,0.07)] [html.dark_&]:border-white/10 [html.dark_&]:bg-[#121216] sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#E4DFD4] bg-[#FAF8F5] text-legacy-red transition-all duration-300 group-hover:border-legacy-red group-hover:bg-legacy-red group-hover:text-white [html.dark_&]:border-white/10 [html.dark_&]:bg-white/5">
                    <Building2 size={20} />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-legacy-red bg-legacy-red/5 border border-legacy-red/15 rounded-full px-3 py-1">
                    Refinance Desk
                  </span>
                </div>

                <h3 className="display mt-5 text-xl font-semibold leading-snug tracking-tight text-[#181818] [html.dark_&]:text-white sm:text-2xl">
                  Unregulated Residential and Commercial Refinance
                </h3>
              </div>

              <dl className="mt-5 border-t border-[#EFECE6] pt-4 [html.dark_&]:border-white/10">
                <div className="flex items-center justify-between text-sm sm:text-[15px]">
                  <dt className="text-[#706D68] [html.dark_&]:text-slate-400">Facility size</dt>
                  <dd className="text-lg font-bold text-[#181818] [html.dark_&]:text-white sm:text-xl">
                    £100k–£100M
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </div>

        {/* Section Navigation Link */}
        <div className="mt-10 flex items-center justify-between border-t border-[#E8E5DF] pt-8 [html.dark_&]:border-white/10">
          <Link
            href="/loans"
            className="focus-ring group inline-flex items-center gap-2 text-sm font-semibold text-theme-primary transition-colors hover:text-legacy-red"
          >
            <span>Explore Financial Services</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 text-legacy-red" />
          </Link>
        </div>
      </div>
    </section>
  );
}
