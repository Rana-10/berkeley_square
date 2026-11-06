"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function PersistentGetFundedButton() {
  return (
    <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 select-none" suppressHydrationWarning>
        <Link
          href="/loan-application"
          className="focus-ring group flex items-center rounded-full bg-legacy-red px-4 py-2 sm:px-5 sm:py-2.5 text-white shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-colors duration-200 hover:bg-legacy-deepRed"
        >
          <div className="text-left">
            <div className="flex items-center gap-1">
              <span className="font-sans text-[11px] sm:text-xs font-black uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white whitespace-nowrap">
                GET FUNDED
              </span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
            <span className="block font-mono text-[8px] sm:text-[9px] font-bold tracking-wider text-white/80 uppercase whitespace-nowrap">
              £100k – £100M+ · 48hr
            </span>
          </div>
        </Link>
    </div>
  );
}
