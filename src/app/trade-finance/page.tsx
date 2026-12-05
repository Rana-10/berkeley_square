import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Trade Finance",
  description:
    "Trade finance from Berkeley Square Capital: import and export finance, structured commodity finance, receivables, working capital, asset-based lending and export credit."
};

// Pre-selects Trade finance on the appointment form
const enquiryHref = "/appointment?service=Trade%20finance";

const services = [
  {
    id: "import-export-finance",
    title: "Import & Export Finance",
    text: "Letters of credit, documentary collections, bonds and guarantees, plus pre-export finance that funds production before goods ship.",
    use: "an importer needs an LC confirmed by a strong bank, or a producer needs cash to fulfil an export contract."
  },
  {
    id: "structured-commodity-finance",
    title: "Structured Commodity Finance",
    text: "Transactional, borrowing-base and pre-payment facilities for metals, minerals, energy and agricultural commodities, secured on the goods and offtake contracts.",
    use: "a trader funds repeat cargoes from mine or refinery to end buyer."
  },
  {
    id: "receivables-supply-chain-finance",
    title: "Receivables & Supply Chain Finance",
    text: "Domestic and non-domestic receivables funding, invoice discounting, payables programmes and supplier finance.",
    use: "an exporter on 90-day terms with overseas buyers wants paid on shipment."
  },
  {
    id: "working-capital-bridges",
    title: "Working Capital Bridges",
    text: "Short-term facilities that cover the gap between paying suppliers and collecting from customers, including stock and inventory finance.",
    use: "a growing business wins a large order its bank lines cannot stretch to."
  },
  {
    id: "asset-finance-abl",
    title: "Asset Finance & Asset-Based Lending",
    text: "Funding against plant, machinery, vehicles, inventory and receivables, from single assets to multi-jurisdiction ABL facilities.",
    use: "a manufacturer refinances its equipment base to release working capital."
  },
  {
    id: "export-credit-project-finance",
    title: "Export Credit & Project Finance",
    text: "ECA-backed and project-level funding for infrastructure, energy and industrial projects, structured with export credit agencies, development lenders and banks.",
    use: "an overseas buyer finances UK-sourced equipment for a new plant."
  }
];

const specialSituations = [
  {
    title: "Restructuring & Turnaround Finance",
    text: "Refinancing and rescue capital for businesses under pressure, arranged alongside their advisers."
  },
  {
    title: "Refinancing of Trade Lines",
    text: "Replacing or restructuring existing trade and working capital facilities when a lender withdraws."
  }
];

const steps = [
  { title: "Initial review", text: "We look at the trade flow, counterparties and documents to see what is fundable." },
  { title: "Structuring", text: "We design the facility around security, tenor and risk mitigation such as insurance or ECA cover." },
  { title: "Funder introduction", text: "We present the deal to the banks, funds and specialist lenders best suited to it." },
  { title: "Execution", text: "We manage terms, documentation and drawdown through to the first shipment." }
];

const teamStrengths = [
  {
    title: "Bank, fund and lender backgrounds",
    text: "Experience originating and running trade finance, asset finance and private debt businesses."
  },
  {
    title: "Global reach",
    text: "Transactions and senior relationships across the UK, USA, EMEA, Africa and the Far East."
  },
  {
    title: "Funder network",
    text: "Access to banks, trade finance funds, export credit agencies and specialist lenders."
  },
  {
    title: "Sector depth",
    text: "Metals and minerals, energy, agriculture, industrial equipment and infrastructure."
  }
];

export default function TradeFinancePage() {
  return (
    <main className="bg-theme-page pt-[var(--office-header-height)] lining-nums">
      {/* Hero */}
      <header className="photo-hero">
        <Image src="/images/editorial/mayfair.webp" alt="" fill sizes="100vw" priority className="photo-hero-image" />
        <div className="container py-14 sm:py-20">
          <p className="eyebrow !text-[#e4b8c2]">Trade Finance</p>
          <h1 className="display mt-4 max-w-[18ch] text-4xl leading-[1.1] sm:text-5xl">
            Finance for every stage of the trade cycle.
          </h1>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-white/85 sm:text-lg">
            From the first purchase order to the final receivable, we arrange the facilities that let importers, exporters, traders and producers buy, ship and sell with confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={enquiryHref}
              className="focus-ring inline-flex min-h-11 items-center gap-2 bg-white px-5 text-sm font-semibold text-[var(--office-ink)] transition-colors hover:bg-stone-100"
            >
              Discuss a facility <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="#services"
              className="focus-ring inline-flex min-h-11 items-center border border-white/60 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View services
            </a>
          </div>
        </div>
      </header>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="container scroll-mt-[calc(var(--office-header-height)+1rem)] py-14 sm:py-20">
        <p className="eyebrow !text-button">Our services</p>
        <h2 id="services-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">
          Six ways we fund trade.
        </h2>
        <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.id} id={service.id} className="flex scroll-mt-[calc(var(--office-header-height)+1.5rem)] flex-col border-t border-theme-primary pt-5">
              <span className="font-mono text-xs font-semibold text-button">0{index + 1}</span>
              <h3 className="display mt-3 text-xl leading-snug text-theme-primary sm:text-2xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-theme-secondary">{service.text}</p>
              <p className="mt-4 text-sm leading-relaxed text-theme-primary">
                <strong className="font-semibold">Typical use:</strong> {service.use}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Special situations */}
      <section
        id="special-situations"
        aria-labelledby="special-situations-title"
        className="scroll-mt-[calc(var(--office-header-height)+1rem)] border-t border-theme-border"
      >
        <div className="container grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.6fr] lg:gap-14">
          <div>
            <p className="eyebrow !text-button">Special situations</p>
            <h2 id="special-situations-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">
              When a business needs to reset.
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {specialSituations.map((item) => (
              <li key={item.title} className="border-t border-theme-primary pt-5">
                <h3 className="display text-xl leading-snug text-theme-primary sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section aria-labelledby="process-title" className="border-y border-theme-border bg-theme-surface">
        <div className="container py-14 sm:py-20">
          <h2 id="process-title" className="display text-3xl leading-tight text-theme-primary sm:text-4xl">How we work</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-button pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-button">Step {index + 1}</span>
                <h3 className="mt-1.5 text-lg font-semibold text-theme-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-theme-secondary">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className="container grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.6fr] lg:gap-14">
        <div>
          <p className="eyebrow !text-button">Our team</p>
          <h2 id="team-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">
            Senior people who have funded trade from every side.
          </h2>
        </div>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamStrengths.map((item) => (
            <li key={item.title} className="border-t border-theme-border pt-4">
              <h3 className="text-base font-semibold text-theme-primary">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="trade-cta-title" className="border-t-4 border-button bg-[#4a1520] text-white">
        <div className="container flex flex-col gap-6 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="trade-cta-title" className="display text-3xl leading-tight sm:text-4xl">Have a trade that needs funding?</h2>
            <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-white/80">
              Share the outline and our trade finance team will come back with how it could be structured.
            </p>
          </div>
          <Link
            href={enquiryHref}
            className="focus-ring inline-flex min-h-11 shrink-0 items-center gap-2 self-start bg-white px-5 text-sm font-semibold text-[#4a1520] transition-colors hover:bg-stone-100 lg:self-auto"
          >
            Speak to the trade finance team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
