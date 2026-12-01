import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const speedAndAgility = [
  { label: "Facility size", value: "£100k–£100M" },
  { label: "Indicative terms", value: "24–48 hours" },
  { label: "Completion", value: "14 days" },
  { label: "Security", value: "Second charge" }
];

const lendingHighlights = [
  { title: "LTV", value: "£250k–£100M" },
  { title: "Unregulated Residential and Commercial Refinance", value: "£100k–£100M" }
];

export function HomeFinanceHighlights() {
  return (
    <section className="border-y border-theme-border bg-theme-surface py-8 sm:py-12" aria-labelledby="home-finance-title">
      <div className="container">
        <div className="grid items-center gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <p className="eyebrow text-button">Financial Services</p>
            <h2 id="home-finance-title" className="display mt-2 max-w-[22ch] text-3xl leading-tight sm:text-4xl">
              Finance structured exactly to your requirements.
            </h2>
            <Link
              href="/loans"
              className="focus-ring mt-3 inline-flex min-h-11 items-center gap-2 border-b-2 border-legacy-red text-sm font-semibold text-button hover:text-button-hover"
            >
              Explore Financial Services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <article className="bg-button px-4 py-4 text-white sm:px-6" aria-labelledby="home-finance-speed">
            <h3 id="home-finance-speed" className="display text-2xl">Speed &amp; Agility</h3>
            <dl className="mt-3 grid grid-cols-2 gap-x-3 sm:gap-x-6">
              {speedAndAgility.map((detail) => (
                <div key={detail.label} className="flex min-w-0 flex-col gap-1 border-t border-white/35 py-2.5">
                  <dt className="text-sm text-white/90">{detail.label}</dt>
                  <dd className="display order-first text-xl leading-tight tabular-nums sm:text-2xl">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="mt-5 grid border-y border-theme-border md:grid-cols-2 md:divide-x md:divide-theme-border">
          {lendingHighlights.map((item) => (
            <article key={item.title} className="grid items-center gap-2 border-theme-border px-2 py-3 first:border-b md:grid-cols-[minmax(0,1fr)_auto] md:gap-4 md:px-4 md:py-4 md:first:border-b-0">
              <h3 className="text-base font-semibold leading-snug text-theme-primary">{item.title}</h3>
              <dl className="md:text-right">
                <dt className="text-sm text-theme-secondary">Facility size</dt>
                <dd className="display text-xl leading-tight text-button">{item.value}</dd>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
