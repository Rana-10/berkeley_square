"use client";

import { SectionHeading } from "@/components/sections/SectionHeading";
import { keyDifferentiators } from "@/data/company";

const homeDifferentiators = [
  "Fast, Responsive Decision-Making",
  "International Reach",
  "End-to-End Service Model",
  "Client-Centric Philosophy"
];

export function WhyChooseUs() {
  const differentiators = keyDifferentiators.filter((diff) => homeDifferentiators.includes(diff.title));

  return (
    <section className="relative py-24 select-none overflow-hidden bg-[#EAF0F5] border-y border-[#C8D5E0] [html.dark_&]:bg-[#101820] [html.dark_&]:border-white/10">
      {/* Subtle Warm Amber/Cashmere Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-sky-600/[0.07] [html.dark_&]:bg-sky-400/[0.05] blur-3xl -z-10 rounded-full"
      />

      <div className="container relative z-10">
        <SectionHeading
          eyebrow="The Berkeley Square Difference"
          title="Why clients choose Berkeley Square."
          description="A full-service property partner, from sourcing and funding to day-to-day asset management."
        />

        <div className="mt-14 grid border-t border-[#C4D1DC] md:grid-cols-2 md:gap-x-12 [html.dark_&]:border-white/15">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <div
                key={diff.title}
                className="group border-b border-[#C4D1DC] py-7 [html.dark_&]:border-white/15"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[10px] tracking-[.16em] text-[#39749F] [html.dark_&]:text-[#78B6DE]">0{index + 1}</span>
                  <Icon size={17} className="text-[#39749F] [html.dark_&]:text-[#78B6DE]" strokeWidth={1.6} />
                  <h3 className="display text-lg font-semibold leading-snug text-[#172D40] transition-colors group-hover:text-[#39749F] [html.dark_&]:text-white [html.dark_&]:group-hover:text-[#78B6DE] sm:text-xl">
                    {diff.title}
                  </h3>
                </div>
                <p className="mt-3 pl-12 text-sm leading-relaxed text-[#526578] [html.dark_&]:text-slate-300">
                  {diff.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
