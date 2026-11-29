"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const financeHighlights = [
  {
    index: "01",
    title: "Speed & Agility",
    details: [
      { label: "Facility size", value: "£100k–£100M" },
      { label: "Indicative terms", value: "24–48 hours" },
      { label: "Completion", value: "14 days" },
      { label: "Security", value: "Second charge" }
    ]
  },
  {
    index: "02",
    title: "LTV",
    details: [{ label: "Facility size", value: "£250k–£100M" }]
  },
  {
    index: "03",
    title: "Unregulated Residential and Commercial Refinance",
    details: [{ label: "Facility size", value: "£100k–£100M" }]
  }
];

export function HomeFinanceHighlights() {
  return (
    <section className="relative overflow-hidden py-14 lining-nums [html.light_&]:bg-[#FAF8F5] [html.dark_&]:bg-[#0d0d12] sm:py-20">
      <div className="container">
        {/* Restrained Section Header (Compact, Refined Typography) */}
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-legacy-red">
            Financial Services
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#181818] [html.dark_&]:text-white sm:text-2xl lg:text-3xl">
            Finance structured exactly to your requirements.
          </h2>
        </div>

        {/* Minimalist Card-Free Precision Editorial Ledger */}
        <div className="mt-10 border-t border-[#E8E5DF] [html.dark_&]:border-white/15">
          {financeHighlights.map((item) => (
            <article
              key={item.title}
              className="grid grid-cols-1 gap-4 border-b border-[#E8E5DF] py-6 [html.dark_&]:border-white/10 sm:py-7 lg:grid-cols-12 lg:gap-8 lg:py-8"
            >
              {/* Item Title & Index */}
              <div className="flex items-baseline gap-3 lg:col-span-5">
                <span className="font-mono text-xs font-semibold text-legacy-red">
                  {item.index}
                </span>
                <h3 className="text-base font-semibold leading-snug text-[#181818] [html.dark_&]:text-white sm:text-lg">
                  {item.title}
                </h3>
              </div>

              {/* Parameter Specification Rows */}
              <div className="lg:col-span-7">
                <dl className="divide-y divide-[#EFECE6] [html.dark_&]:divide-white/10">
                  {item.details.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex items-baseline justify-between gap-4 py-2 text-xs first:pt-0 last:pb-0 sm:text-sm sm:py-2.5"
                    >
                      <dt className="text-[#706D68] [html.dark_&]:text-slate-400">
                        {detail.label}
                      </dt>
                      <dd className="font-semibold text-[#181818] [html.dark_&]:text-white">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>

        {/* Action Link */}
        <div className="mt-8">
          <Link
            href="/loans"
            className="focus-ring group inline-flex items-center gap-2 text-xs font-semibold text-[#181818] underline decoration-legacy-red decoration-1 underline-offset-[5px] transition-colors hover:text-legacy-red [html.dark_&]:text-white sm:text-sm"
          >
            <span>Explore Financial Services</span>
            <ArrowRight size={14} className="shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
