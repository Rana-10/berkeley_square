import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ServiceGroup } from "@/data/services";

export function ServiceGroupSection({ group }: { group: ServiceGroup }) {
  return (
    <section className="border-t border-theme-primary py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-legacy-border pb-6 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2">
            <span className="eyebrow">{group.division} Solutions</span>
          </div>
          <h2 className="display mt-2 text-3xl md:text-4xl text-white [html.light_&]:text-[#121316] font-bold">{group.division}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-legacy-muted [html.light_&]:text-[#555d6b]">{group.intro}</p>
        </div>
        <Link
          href={group.href}
          className="focus-ring group inline-flex min-h-[44px] items-center gap-2 py-1 text-sm font-semibold text-legacy-red transition-all duration-300 hover:text-white [html.light_&]:hover:text-black"
        >
          View division overview <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {group.services.map((service, idx) => (
          <article key={service.title} className="flex flex-col justify-between border-t border-theme-border py-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-white/40 [html.light_&]:text-[#6B6863]">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="display mt-4 text-2xl text-white [html.light_&]:text-[#121316] font-bold transition-colors duration-300">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-legacy-muted [html.light_&]:text-[#555d6b]">{service.description}</p>
            </div>

            <div className="mt-6 border-t border-white/[0.08] [html.light_&]:border-black/[0.08] pt-4">
              <div className="flex flex-wrap gap-2">
                {service.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="border-l-2 border-button pl-2 text-sm text-theme-secondary"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
