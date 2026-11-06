"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { divisions } from "@/data/company";

function EditorialDivisionCard({
  division,
  index
}: {
  division: (typeof divisions)[0];
  index: number;
}) {
  const Icon = division.icon;

  return (
    <Link
      href={division.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12]/90 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)] [html.light_&]:bg-white [html.light_&]:border-[#E4DFD4] [html.light_&]:shadow-[0_12px_30px_rgba(24,24,24,0.04)] [html.light_&]:hover:border-legacy-red/35 [html.light_&]:hover:shadow-[0_20px_40px_rgba(24,24,24,0.08)]"
    >
      {/* Editorial Image Framing */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
        <Image
          src={division.image}
          alt={`${division.name} service image`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 420px"
          quality={85}
          className="object-cover opacity-80 saturate-[.9] transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:saturate-100 [html.light_&]:opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-black/20 [html.light_&]:from-white [html.light_&]:via-transparent [html.light_&]:to-transparent" />
        
        {/* Monospace Index Overlay */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-white/80">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-legacy-red">
            0{index + 1}
          </span>
          <span className="h-2 w-px bg-white/20 [html.light_&]:bg-black/20" />
          <span className="font-mono text-[9px] font-semibold tracking-wider text-white/80 [html.light_&]:text-[#181818]">
            {division.badge}
          </span>
        </div>
      </div>

      {/* Editorial Text Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 [html.light_&]:text-[#666460]">
              Division 0{index + 1}
            </span>
            <div className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors duration-300 group-hover:border-legacy-red/40 group-hover:bg-legacy-red/10 group-hover:text-legacy-red [html.light_&]:border-[#E4DFD4] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]">
              <Icon size={15} />
            </div>
          </div>

          <h3 className="display text-xl sm:text-2xl text-white font-semibold tracking-tight transition-colors duration-300 group-hover:text-white [html.light_&]:text-[#181818] [html.light_&]:group-hover:text-legacy-red">
            {division.name}
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300 [html.light_&]:text-[#555d6b]">
            {division.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 [html.light_&]:border-[#E4DFD4] flex items-center justify-between">
          <span className="text-xs font-semibold text-white/90 transition-colors duration-300 group-hover:text-legacy-red [html.light_&]:text-[#181818]">
            Explore Services
          </span>
          <div className="grid h-6 w-6 place-items-center rounded-full bg-white/5 text-white/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-legacy-red group-hover:text-white [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]">
            <ArrowUpRight size={13} />
          </div>
        </div>
      </div>
    </Link>
  );
}

export function DivisionCards() {
  return (
    <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {divisions.map((division, index) => (
        <RevealItem key={division.name}>
          <EditorialDivisionCard division={division} index={index} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
