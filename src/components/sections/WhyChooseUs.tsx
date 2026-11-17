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
    <section className="relative py-24 select-none overflow-hidden bg-white border-y border-[#E8E5DF] [html.dark_&]:bg-[#121216] [html.dark_&]:border-white/10">
      {/* Subtle Warm Amber/Cashmere Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-amber-600/[0.04] [html.dark_&]:bg-amber-400/[0.03] blur-3xl -z-10 rounded-full"
      />

      <div className="container relative z-10">
        <SectionHeading
          eyebrow="The Berkeley Square Difference"
          title="Why clients choose Berkeley Square."
          description="A full-service property partner, from sourcing and funding to day-to-day asset management."
        />

        <div className="mt-14 grid border-t border-[#E8E5DF] md:grid-cols-2 md:gap-x-12 [html.dark_&]:border-white/15">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <div
                key={diff.title}
                className="group border-b border-[#E8E5DF] py-7 px-3 -mx-3 rounded-xl transition-colors duration-200 hover:bg-[#FAF8F5] [html.dark_&]:border-white/15 [html.dark_&]:hover:bg-white/5"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold text-[#B69A70]">0{index + 1}</span>
                  <div className="grid h-8 w-8 place-items-center rounded-lg border border-[#E8E5DF] bg-[#FAF8F5] text-[#781F32] transition-colors group-hover:border-[#781F32] group-hover:bg-[#781F32] group-hover:text-white [html.dark_&]:border-white/10 [html.dark_&]:bg-white/5 [html.dark_&]:text-[#B69A70]">
                    <Icon size={16} strokeWidth={1.8} />
                  </div>
                  <h3 className="display text-lg font-semibold leading-snug text-[#181818] transition-colors group-hover:text-[#781F32] [html.dark_&]:text-white [html.dark_&]:group-hover:text-[#B69A70] sm:text-xl">
                    {diff.title}
                  </h3>
                </div>
                <p className="mt-3 pl-12 text-sm leading-relaxed text-[#555555] [html.dark_&]:text-slate-300">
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
