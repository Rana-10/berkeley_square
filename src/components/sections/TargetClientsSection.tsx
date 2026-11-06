"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { targetClients } from "@/data/company";

export function TargetClientsSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#C8D5E0] bg-[#EAF0F5] py-20 [html.dark_&]:border-white/10 [html.dark_&]:bg-[#101820] sm:py-24">
      <div className="container relative z-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#D4E0E9] lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90"
                alt="Contemporary prime residence framed by mature landscaping"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                quality={95}
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between border-t border-[#C4D1DC] pt-3 text-[10px] font-medium uppercase tracking-[.16em] text-[#607487] [html.dark_&]:border-white/15 [html.dark_&]:text-slate-400">
              <span>Prime property, considered capital</span>
              <span>01 / 05</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <header className="mb-8 max-w-2xl">
              <p className="eyebrow mb-3 !text-[#39749F] [html.dark_&]:!text-[#78B6DE]">Who We Serve</p>
              <h2 className="display text-3xl font-semibold leading-tight tracking-tight text-[#172D40] [html.dark_&]:text-white sm:text-4xl">
                Clear thinking for every kind of property ambition.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#526578] [html.dark_&]:text-slate-300 sm:text-base">
                We work with private clients, investors and businesses to structure finance and source property around the opportunity in front of them.
              </p>
            </header>

            <div className="border-t border-[#C4D1DC] [html.dark_&]:border-white/15">
              {targetClients.map((client, idx) => (
                <div key={client.title} className="grid gap-2 border-b border-[#C4D1DC] py-4 [html.dark_&]:border-white/15 sm:grid-cols-[2.5rem_1fr] sm:gap-4 sm:py-5">
                  <span className="pt-1 font-mono text-[10px] tracking-[.16em] text-[#39749F] [html.dark_&]:text-[#78B6DE]">0{idx + 1}</span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="display text-lg font-semibold text-[#211F1B] [html.dark_&]:text-white sm:text-xl">{client.title}</h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#39749F] [html.dark_&]:text-[#78B6DE]">{client.badge}</span>
                    <p className="basis-full text-sm leading-relaxed text-[#526578] [html.dark_&]:text-slate-300">{client.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 border-l-2 border-[#39749F] pl-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 [html.dark_&]:border-[#78B6DE]">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#39749F] [html.dark_&]:text-[#78B6DE]">Bespoke advisory</p>
                <p className="mt-1 text-sm text-[#526578] [html.dark_&]:text-slate-300">Have a complex or cross-border requirement?</p>
              </div>
              <ButtonLink href="/contact" className="w-fit text-xs font-bold uppercase">
                Speak with an adviser <ArrowRight size={13} className="ml-1" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
