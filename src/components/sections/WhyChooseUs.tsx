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
    <section className="bg-[var(--accent-red-deep)] py-8 text-white sm:py-12" aria-labelledby="berkeley-difference-title">
      <div className="container grid gap-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-10">
        <header>
          <p className="eyebrow !text-white/90">The Berkeley Square Difference</p>
          <h2 id="berkeley-difference-title" className="display mt-2 max-w-[21ch] text-3xl leading-tight sm:text-4xl">
            Why clients choose Berkeley Square.
          </h2>
          <p className="mt-2 max-w-[42ch] text-base leading-relaxed text-white/90">
            A full-service property partner, from sourcing and funding to day-to-day asset management.
          </p>
        </header>

        <ul className="grid border-t border-white/40 sm:grid-cols-2 sm:gap-x-6">
          {differentiators.map(({ title, icon: Icon, description }) => (
            <li key={title} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2.5 border-b border-white/30 py-3.5">
              <Icon size={19} className="mt-0.5 text-white/90" strokeWidth={1.65} aria-hidden="true" />
              <div>
                <h3 className="display text-xl leading-tight">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/90">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
