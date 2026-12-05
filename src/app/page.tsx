import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Database, Layers, Ship } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingSection, KeyFigures, SectionIntro, TextLink } from "@/components/ui/Editorial";
import { company } from "@/data/company";
import { PROPERTY_SITE_URL } from "@/lib/site-links";
import styles from "./page-hero.module.css";

const portfolio = [
  {
    icon: Database,
    title: "Advisory",
    text: "Business finance for growing companies: purchase order finance, capital raising and investment support, structured with a wide panel of lenders and investors.",
    href: "/advisory"
  },
  {
    icon: Layers,
    title: "Asset & Portfolio Management",
    text: "End-to-end management of your assets and portfolios, designed to preserve, grow and optimise value over time, including real estate through Berkeley Square Real Estate.",
    href: "/asset-management"
  },
  {
    icon: Ship,
    title: "Trade Finance",
    text: "Import and export finance, structured commodity finance, receivables and working capital facilities that keep international trade moving.",
    href: "/trade-finance"
  }
];

const tradeFinance = [
  {
    title: "Import & Export Finance",
    text: "Letters of credit, documentary collections, guarantees and pre-export finance for both sides of a cross-border trade."
  },
  {
    title: "Structured Commodity Finance",
    text: "Transactional and pre-payment facilities for metals, minerals, energy and agricultural flows, secured on the goods and offtake."
  },
  {
    title: "Receivables & Supply Chain Finance",
    text: "Domestic and non-domestic receivables funding, payables and supplier programmes that release cash from the trade cycle."
  },
  {
    title: "Working Capital Bridges",
    text: "Short-term facilities that bridge the gap between paying suppliers and getting paid, including stock and inventory finance."
  },
  {
    title: "Asset Finance & Asset-Based Lending",
    text: "Funding raised against plant, equipment, inventory and receivables, from single assets to international ABL facilities."
  },
  {
    title: "Export Credit & Project Finance",
    text: "ECA-backed and project-level funding for infrastructure, energy and industrial projects, arranged with export credit agencies and lenders."
  }
];

const assetManagement = [
  {
    title: "Asset & Portfolio Management",
    text: "Ongoing oversight of investment holdings, with regular performance review against your objectives."
  },
  {
    title: "Asset Structuring",
    text: "Holding and ownership structures that protect assets and support funding against them."
  },
  {
    title: "Valuation, Recovery & Disposals",
    text: "Independent valuation, repatriation of assets held abroad and managed disposal, including auction."
  }
];

const advisory = [
  { title: "Purchase Order Finance", text: "Funding to pay suppliers and fulfil confirmed customer orders." },
  { title: "Capital Raising", text: "Debt and equity raises, from growth capital to structured and leveraged finance." },
  { title: "Investment Support", text: "Investor readiness, business plans, due diligence preparation and introductions." },
  { title: "Corporate & Acquisition Finance", text: "Funding for acquisitions, management buy-outs and refinancing." }
];

const keyFigures = [
  { label: "Established", value: String(company.establishedYear), caption: "Serving clients from London for over a decade." },
  { label: "Headquarters", value: "Mayfair", caption: "Berkeley Square House, London W1J 6BD." },
  { label: "Global offices", value: String(company.globalHubs.length), caption: "Across the UK, Middle East, Europe, the USA and Asia." },
  { label: "Get in touch", value: "Direct", caption: `Call ${company.phoneDisplay} or email ${company.email}.` }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-theme-page">
      <HeroSection />

      {/* Portfolio of services */}
      <section id="services" className="container scroll-mt-[calc(var(--office-header-height)+1rem)] pt-14 lg:pt-20">
        <SectionIntro
          eyebrow="Portfolio of services"
          title="Finance, trade and asset management under one roof."
          description="A holistic, integrated suite of services for individuals, families and businesses with a global outlook."
        />
        <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {portfolio.map(({ icon: Icon, title, text, href }) => (
            <li key={title} className="flex flex-col border-t border-theme-primary pt-5">
              <Icon size={20} aria-hidden="true" className="text-button" />
              <h3 className="display mt-4 text-2xl leading-snug text-theme-primary">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-theme-secondary">{text}</p>
              <div className="mt-4">
                <TextLink href={href}>Explore services</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Trade Finance */}
      <section aria-labelledby="home-trade-title" className="mt-16 bg-[var(--office-ink)] text-white lg:mt-24">
        <div className="container py-14 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
            <div>
              <p className="eyebrow !text-[#e4b8c2]">Trade Finance</p>
              <h2 id="home-trade-title" className="display mt-4 max-w-[22ch] text-3xl leading-tight sm:text-4xl">
                Funding that moves goods, commodities and capital across borders.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Our team brings decades of origination experience from banks, trade finance funds and asset finance houses, with relationships across the UK, USA, EMEA and the Far East.
            </p>
          </div>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {tradeFinance.map((item, index) => (
              <li key={item.title} className="border-t border-white/25 pt-4">
                <span className="font-mono text-xs font-semibold text-[#e4b8c2]">0{index + 1}</span>
                <h3 className="display mt-2 text-xl leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/trade-finance"
            className="focus-ring mt-12 inline-flex min-h-11 items-center gap-2 bg-white px-5 text-sm font-semibold text-[var(--office-ink)] transition-colors hover:bg-stone-100"
          >
            Explore Trade Finance <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Asset Management */}
      <section aria-labelledby="home-assets-title" className="container py-14 sm:py-20">
        <SectionIntro
          id="home-assets-title"
          eyebrow="Asset management"
          title="Assets managed around your objectives."
          description="From holding structures to eventual exit, we look after operating, financial and real assets as one portfolio."
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-x-8">
          <ul className="border-t border-theme-border lg:col-span-7">
            {assetManagement.map((item) => (
              <li key={item.title} className="border-b border-theme-border py-5">
                <h3 className="display text-xl leading-snug text-theme-primary">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="self-start sm:max-w-xl lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <div className="real-estate-photo relative aspect-[16/9] overflow-hidden lg:aspect-[4/3] bg-[var(--office-ink)]">
              <Image
                src="/images/editorial/real-estate.webp"
                alt="Courtyard of a London brick townhouse with steps, planting and garden furniture"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="border-t-2 border-button pt-5">
              <p className="eyebrow !text-button">Real Estate</p>
              <h3 className="display mt-3 text-2xl leading-snug text-theme-primary">Berkeley Square Real Estate</h3>
              <p className="mt-2 text-sm leading-relaxed text-theme-secondary">
                Property sales, lettings and property finance are handled by our real estate subsidiary.
              </p>
              <a
                href={PROPERTY_SITE_URL}
                className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-button underline decoration-legacy-red decoration-1 underline-offset-[6px]"
              >
                Visit Berkeley Square Real Estate <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory */}
      <section aria-labelledby="home-finance-title" className="border-y border-theme-border bg-theme-surface">
        <div className="container grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Advisory</p>
            <h2 id="home-finance-title" className="display text-3xl leading-tight text-theme-primary sm:text-4xl">
              Business finance for companies with ambition.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-theme-secondary">
              Whether funding a large order, raising capital or preparing for investment, we structure the right finance and introduce the right funders.
            </p>
            <div className="mt-4">
              <TextLink href="/appointment?service=Advisory">Speak to a business finance specialist</TextLink>
            </div>
          </div>
          <ul className="border-t border-theme-border lg:col-span-6 lg:col-start-7">
            {advisory.map((item) => (
              <li key={item.title} className="border-b border-theme-border py-4">
                <h3 className="text-base font-semibold text-theme-primary">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container pb-20 pt-14 lg:pb-28 lg:pt-20">
        <SectionIntro
          eyebrow="About the firm"
          title="A London firm with a global reach."
          description={company.slogan}
        />
        <KeyFigures items={keyFigures} className={styles.metrics} />

        <section className="mt-16 grid gap-6 border-t border-theme-border pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl lg:col-span-5">Our leadership</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-relaxed text-theme-secondary">
              Berkeley Square Capital is led by experienced professionals in investment, capital raising and international business.
            </p>
            <div className="mt-4">
              <TextLink href="/about">Meet the team</TextLink>
            </div>
          </div>
        </section>

        <ClosingSection
          title="Ready to structure your facility?"
          description="A senior specialist can advise on the right funding solution for your needs."
        >
          <ButtonLink href="/appointment" className="justify-center">
            Speak to a specialist <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </ClosingSection>
      </div>
    </main>
  );
}
