import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ServiceCta, ServiceHero, ServiceProcess } from "@/components/sections/ServiceLanding";
import { PROPERTY_SITE_URL } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "Asset Management",
  description:
    "Asset management from Berkeley Square Capital: asset oversight and reporting, asset structuring, natural resources and critical minerals finance, co-investment and acquisitions, special situations, valuation and disposals, and real estate."
};

type AssetService = {
  /** Anchor the main menu links to */
  id: string;
  title: string;
  text: string;
  /** Labelled notes, e.g. "What it covers" */
  notes?: { label: string; text: string }[];
  /** Sub-services listed under the description */
  items?: { title: string; text: string }[];
};

const principles = [
  { title: "Know what you own", text: "Every asset is verified independently: title, condition, value and the people running it." },
  { title: "Structure before scale", text: "The right holding structure makes an asset protectable, financeable and saleable." },
  { title: "Plan the exit early", text: "We agree how and when value will be realised from the start, not at the end." }
];

const services: AssetService[] = [
  {
    id: "asset-oversight",
    title: "Asset Oversight & Reporting",
    text: "Ongoing stewardship of operating businesses and real assets held across jurisdictions, so owners always know what they hold, how it is performing and what needs to change.",
    notes: [
      { label: "What it covers", text: "Performance tracking, budget and capital expenditure review, management and board reporting, and clear recommendations for action." },
      { label: "Who it suits", text: "Families, founders and shareholders whose wealth sits in businesses and property rather than a single account." }
    ]
  },
  {
    id: "asset-structuring",
    title: "Asset Structuring",
    text: "Holding and ownership structures that protect assets, satisfy investors and make assets financeable, including UK or UAE holding companies over local operating companies.",
    notes: [
      {
        label: "What it covers",
        text: "Group structure design, joint-venture and shareholder arrangements, ring-fencing of liabilities, and preparing assets for lender or investor scrutiny, working with your legal and tax advisers."
      }
    ]
  },
  {
    id: "natural-resources",
    title: "Natural Resources & Critical Minerals Finance",
    text: "Funding for mining and critical minerals projects, from discovery to production and the public markets, in collaboration with our sister company, BSQ Energy.",
    items: [
      { title: "Critical minerals finance", text: "Debt and equity for exploration, development and processing." },
      { title: "Offtake finance", text: "Facilities secured against contracted sales to buyers and traders." },
      { title: "Pre-production offtake finance", text: "Prepayment funding for construction and ramp-up, repaid from future output." },
      { title: "Flotation of mines", text: "Preparing mining companies to list on AIM, the Main Market, TSX-V or ASX, alongside nominated advisers and brokers." }
    ]
  },
  {
    id: "co-investment-acquisitions",
    title: "Co-Investment & Acquisitions",
    text: "Sourcing, structuring and executing acquisitions of businesses, projects and real assets alongside family offices, private investors and strategic partners.",
    notes: [
      {
        label: "What it covers",
        text: "Opportunity sourcing, commercial and financial due diligence, valuation, deal structure and negotiation, through to completion and handover to ongoing oversight."
      }
    ]
  },
  {
    id: "special-situations",
    title: "Special Situations & Distressed Assets",
    text: "Stepping in where an owner, developer or project is under pressure, with solutions that protect value for everyone at the table.",
    notes: [
      { label: "What it covers", text: "Fully secured short-term capital, recapitalisation, and acquisition of stakes or whole assets alongside co-investors, structured security-first." },
      { label: "Who it suits", text: "Owners, lenders and investors in stalled projects, over-leveraged assets and businesses needing a reset." }
    ]
  },
  {
    id: "valuation-disposals",
    title: "Valuation, Recovery & Disposals",
    text: "Independent valuation, repatriation of assets held abroad and managed disposal of businesses, plant and equipment, including by auction.",
    notes: [{ label: "When it fits", text: "A portfolio review, a lender requirement, a dispute, an exit, or assets stranded in another jurisdiction." }]
  }
];

const realEstate = [
  { title: "Sales & lettings", text: "Residential and commercial sales, lettings and management for landlords." },
  { title: "Property finance", text: "Funding for investors and developers, from acquisition to refinance." },
  { title: "Property asset management", text: "Oversight of individual buildings and portfolios, from tenancy to capital works." },
  { title: "Development & special situations", text: "Stalled schemes and distressed property, with secured capital or acquisition alongside co-investors." }
];

const assetClasses = [
  "Operating businesses and private company shareholdings",
  "Mining and critical minerals projects, financed alongside BSQ Energy",
  "Infrastructure and energy projects",
  "Plant, machinery and industrial equipment",
  "Real estate, through Berkeley Square Real Estate"
];

const clients = [
  "Families and family offices with holdings in several countries",
  "Founders and shareholders of private businesses",
  "Natural-resource and infrastructure project sponsors",
  "Co-investors and lenders looking for a hands-on partner",
  "Owners and creditors in special situations"
];

const steps = [
  { title: "Assess", text: "An independent review of the asset: title, condition, value, risks and the people involved." },
  { title: "Structure", text: "The holding, funding and governance arrangements that protect value and fit your objectives." },
  { title: "Oversee", text: "Regular reporting and active management, with decisions brought to you early." },
  { title: "Realise", text: "A planned exit, refinancing or hold, executed when the timing is right." }
];

const protections = [
  { title: "Security first", text: "We only commit capital where it is properly secured and documented." },
  { title: "Independent verification", text: "Valuations, assays and inspections come from recognised third parties." },
  { title: "Aligned interests", text: "Fees and any co-investment are agreed and disclosed up front." },
  { title: "Discretion", text: "Holdings, counterparties and situations stay confidential." }
];

const enquiryHref = "/appointment?service=Asset%20management";
const anchorOffset = "scroll-mt-[calc(var(--office-header-height)+1.5rem)]";

function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 border-t border-theme-border">
      {items.map((item) => (
        <li key={item} className="border-b border-theme-border py-3.5 text-base leading-relaxed text-theme-primary">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function AssetManagementPage() {
  return (
    <main className="bg-theme-page pt-[var(--office-header-height)] lining-nums">
      <ServiceHero
        eyebrow="Asset Management"
        title="Real assets, managed for the long term."
        intro="We structure, oversee, acquire and realise operating and real assets for families, founders and co-investors, finance natural-resource projects alongside our sister company BSQ Energy, and hold property through our subsidiary, Berkeley Square Real Estate."
        enquiryHref={enquiryHref}
        enquiryLabel="Arrange a conversation"
      />

      {/* Principles */}
      <section aria-label="Our approach" className="container py-10 sm:py-14">
        <ul className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          {principles.map((item) => (
            <li key={item.title} className="border-t border-theme-primary pt-4">
              <h2 className="display text-xl leading-snug text-theme-primary">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className={`border-y border-theme-border bg-theme-surface ${anchorOffset}`}>
        <div className="container py-14 sm:py-20">
          <p className="eyebrow !text-button">Our services</p>
          <h2 id="services-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">
            From first acquisition to final exit.
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-theme-secondary">
            Six services covering the life of an asset, delivered by one senior team.
          </p>
          <ol className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {services.map((service, index) => (
              <li key={service.id} id={service.id} className={`flex flex-col border-t border-theme-primary pt-5 ${anchorOffset}`}>
                <span className="font-mono text-xs font-semibold text-button">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="display mt-3 text-xl leading-snug text-theme-primary sm:text-2xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-theme-secondary">
                  {service.id === "natural-resources" ? (
                    <>
                      Funding for mining and critical minerals projects, from discovery to production and the public markets, in collaboration with our sister company,{" "}
                      <a
                        href="https://www.bsqenergy.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring font-semibold text-button underline decoration-legacy-red decoration-1 underline-offset-4"
                      >
                        BSQ Energy
                      </a>
                      .
                    </>
                  ) : (
                    service.text
                  )}
                </p>
                {service.notes?.map((note) => (
                  <div key={note.label} className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-theme-primary">{note.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{note.text}</p>
                  </div>
                ))}
                {service.items && (
                  <dl className="mt-4 border-t border-theme-border">
                    {service.items.map((item) => (
                      <div key={item.title} className="border-b border-theme-border py-3">
                        <dt className="text-sm font-semibold text-theme-primary">{item.title}</dt>
                        <dd className="mt-0.5 text-sm leading-relaxed text-theme-secondary">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Real estate */}
      <section id="real-estate" aria-labelledby="real-estate-title" className={`container py-14 sm:py-20 ${anchorOffset}`}>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <p className="eyebrow !text-button">Real estate</p>
            <h2 id="real-estate-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">
              Property, through Berkeley Square Real Estate.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-secondary">
              Property has been part of our business since 2015. Today it sits with our dedicated subsidiary, so property clients get specialist attention and our wider asset management benefits from its market knowledge.
            </p>
            <a
              href={`${PROPERTY_SITE_URL}/contact`}
              className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-button underline decoration-legacy-red decoration-1 underline-offset-[6px]"
            >
              Enquire with Berkeley Square Real Estate <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {realEstate.map((item) => (
              <li key={item.title} className="border-t border-theme-primary pt-4">
                <h3 className="display text-xl leading-snug text-theme-primary">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Asset classes and clients */}
      <section aria-label="Asset classes and clients" className="border-t border-theme-border">
        <div className="container grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-x-16">
          <div>
            <p className="eyebrow !text-button">What we look after</p>
            <h2 className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">Asset classes</h2>
            <RuledList items={assetClasses} />
          </div>
          <div>
            <p className="eyebrow !text-button">Who we work with</p>
            <h2 className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">Owners, investors and the people around them.</h2>
            <RuledList items={clients} />
          </div>
        </div>
      </section>

      <ServiceProcess eyebrow="Process" steps={steps} />

      {/* Principles that protect clients */}
      <section aria-labelledby="protections-title" className="container py-14 sm:py-20">
        <p className="eyebrow !text-button">Our principles</p>
        <h2 id="protections-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">
          How we protect your interests
        </h2>
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {protections.map((item) => (
            <li key={item.title} className="border-t border-theme-primary pt-4">
              <h3 className="text-lg font-semibold text-theme-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-theme-secondary">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <ServiceCta
        title="Want a second view on what you hold?"
        text="Start with a confidential conversation about your assets and what you want them to do."
        label="Arrange a conversation"
        enquiryHref={enquiryHref}
      />
    </main>
  );
}
