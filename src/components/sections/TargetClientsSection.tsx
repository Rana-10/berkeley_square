"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { targetClients } from "@/data/company";

export function TargetClientsSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#E8E5DF] bg-[#FAF8F5] py-20 [html.dark_&]:border-white/10 [html.dark_&]:bg-[#0d0d12] sm:py-28 select-none">
      <div className="container relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column: Premium Architectural Photography Frame */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#ECE7DE] shadow-[0_20px_45px_-12px_rgba(24,24,24,0.07)] [html.dark_&]:border-white/10 [html.dark_&]:bg-black">
                <Image
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1600&q=90"
                  alt="Prime Mayfair London classic architectural residence"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  quality={95}
                  className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                />

                {/* Subtle Luxury Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                {/* Floating Top Pill */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 backdrop-blur-md text-white shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70] animate-pulse" />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#B69A70]">
                    Mayfair, London
                  </span>
                  <span className="h-2.5 w-px bg-white/20" />
                  <span className="font-mono text-[9px] font-medium tracking-wider text-white/90">
                    Private Capital Desk
                  </span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute inset-x-5 bottom-5 z-10 rounded-2xl border border-white/30 bg-white/95 p-5 backdrop-blur-md shadow-xl text-[#181818] [html.dark_&]:bg-[#121216]/95 [html.dark_&]:border-white/15 [html.dark_&]:text-white">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#781F32] [html.dark_&]:text-[#B69A70]">
                    Client Portfolio Advisory
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#181818] [html.dark_&]:text-white leading-snug">
                    Prime property, considered capital.
                  </p>
                  <p className="mt-1 text-xs text-[#555555] [html.dark_&]:text-slate-300 leading-relaxed">
                    Structuring bespoke debt and property transactions for UK and international private clients.
                  </p>
                </div>
              </div>

              {/* Trust Metric Badge */}
              <div className="flex items-center justify-between rounded-2xl border border-[#E8E5DF] bg-white p-4 text-xs text-[#555555] shadow-sm [html.dark_&]:border-white/10 [html.dark_&]:bg-[#16161c] [html.dark_&]:text-slate-300">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={16} className="text-[#781F32] [html.dark_&]:text-[#B69A70]" />
                  <span className="font-semibold text-[#181818] [html.dark_&]:text-white">Discreet & Institutional</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A8782] [html.dark_&]:text-slate-400">
                  Strict Confidentiality
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Client Profiles */}
          <div className="lg:col-span-7">
            <header className="mb-8 max-w-2xl">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#781F32] block mb-3 [html.dark_&]:text-[#B69A70]">
                Who We Serve
              </span>
              <h2 className="display text-3xl font-semibold leading-tight tracking-tight text-[#181818] [html.dark_&]:text-white sm:text-4xl">
                Clear thinking for every kind of property ambition.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#555555] [html.dark_&]:text-slate-300 sm:text-base">
                We work with private clients, investors and businesses to structure finance and source property around the opportunity in front of them.
              </p>
              <div className="mt-5 h-1 w-12 bg-[#B69A70]" />
            </header>

            {/* Client Segments List */}
            <div className="border-t border-[#E8E5DF] [html.dark_&]:border-white/15">
              {targetClients.map((client, idx) => (
                <div
                  key={client.title}
                  className="group grid gap-2 border-b border-[#E8E5DF] py-5 px-3 -mx-3 rounded-xl transition-colors duration-200 hover:bg-white/60 [html.dark_&]:border-white/15 [html.dark_&]:hover:bg-white/5 sm:grid-cols-[2.5rem_1fr] sm:gap-4 sm:py-6"
                >
                  <span className="pt-1 font-mono text-xs font-bold text-[#B69A70]">
                    0{idx + 1}
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="display text-lg font-semibold text-[#181818] transition-colors group-hover:text-[#781F32] [html.dark_&]:text-white [html.dark_&]:group-hover:text-[#B69A70] sm:text-xl">
                      {client.title}
                    </h3>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#781F32] [html.dark_&]:text-[#B69A70]">
                      {client.badge}
                    </span>
                    <p className="basis-full text-sm leading-relaxed text-[#555555] [html.dark_&]:text-slate-300 mt-1">
                      {client.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bespoke Advisory Callout */}
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border-l-4 border-[#781F32] bg-white p-5 shadow-sm [html.dark_&]:bg-[#16161c] [html.dark_&]:border-[#B69A70] sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#781F32] [html.dark_&]:text-[#B69A70]">
                  Bespoke Advisory Desk
                </p>
                <p className="mt-1 text-sm font-medium text-[#181818] [html.dark_&]:text-white">
                  Have a complex or cross-border property requirement?
                </p>
                <p className="text-xs text-[#777777] [html.dark_&]:text-slate-400 mt-0.5">
                  Direct access to our Mayfair private client partners.
                </p>
              </div>
              <ButtonLink href="/contact" className="w-fit text-xs font-bold uppercase shrink-0">
                Speak with an adviser <ArrowRight size={13} className="ml-1" />
              </ButtonLink>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
