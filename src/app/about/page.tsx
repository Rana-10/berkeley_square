import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import {
  ClosingSection,
  DetailRow,
  EditorialRow,
  SectionIntro,
  TextLink,
  editorialMainClass,
  editorialSectionClass
} from "@/components/ui/Editorial";
import { company, coreValues } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us | Mission, Values & Financial Engineering",
  description: "Established in 2015, Berkeley Square Capital delivers seamless cross-border real estate and financial engineering solutions across the UK, Middle East, Europe, USA, and Asia."
};

const divisionDetails = [
  {
    name: "Financial Services",
    href: "/loans",
    badge: "Debt & Equity Structuring",
    tagline: "Fast, flexible, and tailor-made debt structuring across the entire capital stack.",
    pillars: [
      { label: "Bridging Finance", text: "Tailor-made bridging structured exactly per requirements. Fast & flexible completion for auctions, distressed sales, and time-critical needs." },
      { label: "Development Finance", text: "Structured lending for new builds, conversions, refurbishments, and mixed-use schemes at every stage." },
      { label: "Mortgage Solutions", text: "Residential, buy-to-let, and international mortgage structures for UK and overseas buyers." }
    ],
    tags: ["Bridging", "Auction Protocol", "Development Lending", "International Mortgages"]
  },
  {
    name: "Property Transactions",
    href: "/property",
    badge: "Prime Real Estate Advisory",
    tagline: "End-to-end acquisition sourcing and market-aligned sales execution across prime markets.",
    pillars: [
      { label: "Acquisition Advisory", text: "Strategic sourcing and end-to-end purchase support for prime residential, commercial, and investment assets." },
      { label: "Sales & Disposal", text: "Market-aligned valuation, targeted international marketing, and efficient transaction management to maximise speed and value." },
      { label: "Discreet Execution", text: "Confidential off-market positioning for private clients, family offices, and developers." }
    ],
    tags: ["Acquisitions", "Asset Disposal", "Prime Residential", "Commercial Advisory"]
  },
  {
    name: "Asset & Portfolio Management",
    href: "/construction",
    badge: "Lifecycle Stewardship",
    tagline: "Complete property care, tenancy governance, and multi-market portfolio rebalancing.",
    pillars: [
      { label: "Rental Management", text: "Full tenant vetting, automated rent collection, maintenance coordination, and statutory regulatory compliance." },
      { label: "Portfolio Management", text: "Strategic planning, performance monitoring, asset rebalancing, and long-term capital value enhancement." },
      { label: "Cross-Border Support", text: "Seamless multi-jurisdiction reporting for international property investors." }
    ],
    tags: ["Rental Management", "Portfolio Strategy", "Asset Rebalancing", "Tenant Care"]
  }
];

const globalHubs = [
  { country: "United Kingdom", city: "London (Global HQ)", detail: "Mayfair Trading Office & Great Portland Street Registered Office", flags: ["gb"] },
  { country: "United Arab Emirates", city: "Dubai", detail: "Middle East Regional Capital & Acquisition Hub", flags: ["ae"] },
  { country: "Saudi Arabia", city: "Riyadh", detail: "Gulf Strategic Advisory & Sovereign Real Estate Lines", flags: ["sa"] },
  { country: "Oman", city: "Muscat", detail: "Private Wealth & Commercial Asset Management Desk", flags: ["om"] },
  { country: "Cyprus", city: "Limassol & Nicosia", detail: "Eastern Mediterranean Investment & Residency Advisory", flags: ["cy"] },
  { country: "Greece", city: "Athens", detail: "Southern European Gateway & Mediterranean Advisory", flags: ["gr"] },
  { country: "Spain", city: "Madrid & Marbella", detail: "Iberian Prime Property & Lifestyle Investment Desk", flags: ["es"] },
  { country: "United States", city: "New York & Miami", detail: "Transatlantic Capital, Family Office & Acquisition Desk", flags: ["us"] },
  { country: "Far East Asia", city: "Singapore, Hong Kong & Tokyo", detail: "Asia-Pacific Private Client & Cross-Border Capital Desk", flags: ["sg", "hk", "jp"] },
  { country: "Pakistan", city: "Islamabad & Lahore", detail: "South Asia Cross-Border Investment & Development Desk", flags: ["pk"] }
];

const statements = [
  {
    eyebrow: "Our Mission",
    title: "Empowering investment through speed, flexibility & trusted advice.",
    text: company.mission
  },
  {
    eyebrow: "Our Business Philosophy",
    title: "Sustainable value built on trust, expertise & long-term partnerships.",
    text: company.philosophy
  }
];

export default function AboutPage() {
  return (
    <main className={editorialMainClass}>
      <div className="container pb-24">
        {/* Introduction */}
        <header className="max-w-4xl">
          <p className="eyebrow mb-5">Est. 2015 · London Mayfair HQ</p>
          <h1 className="display text-4xl leading-[1.1] text-theme-primary sm:text-5xl lg:text-6xl">
            Your Global Partner in Real Estate &amp; Finance.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-theme-secondary sm:text-lg">
            Headquartered in the heart of London, with established offices and operations across the United Kingdom, Dubai, Oman, Pakistan, Saudi Arabia, Greece, the USA, Spain, Cyprus, and Far East Asia, Berkeley Square Capital delivers seamless cross-border real estate and financial solutions to private clients, investors, developers, and institutions worldwide.
          </p>
        </header>

        {/* Group charter */}
        <figure className="mt-14 border-y border-theme-primary py-10 lg:mt-20 lg:py-14">
          <blockquote className="display max-w-4xl text-2xl leading-snug text-theme-primary sm:text-3xl lg:text-4xl">
            “Delivering fast, flexible, and tailored solutions covering every stage of the property and funding lifecycle.”
          </blockquote>
          <figcaption className="mt-6 text-sm text-theme-muted">
            <span className="font-semibold text-theme-primary">Group Charter</span> · BSQ Group · Mayfair London · Est. 2015
          </figcaption>
        </figure>

        {/* Mission and philosophy */}
        <section className={`${editorialSectionClass} grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-x-16`}>
          {statements.map((statement) => (
            <div key={statement.eyebrow}>
              <p className="eyebrow mb-4">{statement.eyebrow}</p>
              <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl">{statement.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-theme-secondary">{statement.text}</p>
            </div>
          ))}
        </section>

        {/* Core values */}
        <section className={editorialSectionClass}>
          <SectionIntro
            eyebrow="Our Core Values"
            title="The principles that govern every transaction."
            description="Our values guide how we advise clients, underwrite capital, and manage real estate across global jurisdictions."
          />
          <ol className="mt-12 border-t border-theme-primary">
            {coreValues.map((value, index) => (
              <li
                key={value.title}
                className="grid grid-cols-[2rem_1fr] gap-y-2 border-b border-theme-border py-6 lg:grid-cols-12 lg:gap-x-8 lg:py-8"
              >
                <span className="pt-1.5 text-xs font-semibold text-legacy-red lg:col-span-1">{index + 1}</span>
                <h3 className="display text-2xl leading-tight text-theme-primary lg:col-span-4">{value.title}</h3>
                <p className="col-start-2 text-sm leading-relaxed text-theme-secondary sm:text-base lg:col-span-6 lg:col-start-7">{value.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Geographical reach */}
        <section className={editorialSectionClass}>
          <SectionIntro
            eyebrow="Geographical Reach"
            title="Nationwide UK coverage with an international outlook."
            description="Berkeley Square Capital serves clients throughout the United Kingdom and internationally across Europe, the Middle East, the United States, and Asia."
          />
          <ul className="mt-12 border-t border-theme-primary">
            {globalHubs.map((hub) => (
              <li
                key={hub.country}
                className="grid grid-cols-1 gap-y-1 border-b border-theme-border py-5 md:grid-cols-12 md:gap-x-8 md:py-6"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <FlagImages country={hub.country} flags={hub.flags} />
                  <h3 className="display text-xl text-theme-primary">{hub.country}</h3>
                </div>
                <p className="text-sm font-semibold text-theme-primary md:col-span-3 md:self-center">{hub.city}</p>
                <p className="text-sm leading-relaxed text-theme-secondary md:col-span-5 md:self-center">{hub.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Group divisions */}
        <section className={editorialSectionClass}>
          <SectionIntro
            eyebrow="Integrated Specialist Divisions"
            title="Covering every stage of the property & funding lifecycle."
            description="We operate as a fully integrated group with specialist divisions delivering agility, transparency, and personal service."
          />
          <div className="mt-12 border-t border-theme-primary">
            {divisionDetails.map((division) => (
              <EditorialRow
                key={division.name}
                intro={
                  <>
                    <p className="text-sm font-semibold text-legacy-red">{division.badge}</p>
                    <h3 className="display mt-2 text-2xl leading-tight text-theme-primary sm:text-3xl">{division.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-theme-secondary sm:text-base">{division.tagline}</p>
                  </>
                }
                details={
                  <>
                    <dl>
                      {division.pillars.map((pillar) => (
                        <div key={pillar.label} className="border-t border-theme-border py-4 first:border-t-0 first:pt-0">
                          <dt className="text-sm font-semibold text-theme-primary">{pillar.label}</dt>
                          <dd className="mt-1 text-sm leading-relaxed text-theme-secondary">{pillar.text}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="border-t border-theme-border pt-4 text-xs leading-relaxed text-theme-muted">
                      {division.tags.join(" · ")}
                    </p>
                  </>
                }
                action={<TextLink href={division.href}>Explore {division.name}</TextLink>}
              />
            ))}
          </div>
        </section>

        {/* Company history */}
        <section className={`${editorialSectionClass} grid grid-cols-1 gap-12 border-t border-theme-primary pt-10 lg:grid-cols-12 lg:gap-x-8 lg:pt-14`}>
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4">Company History &amp; Proven Heritage</p>
            <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl">Established in 2015 in Mayfair, London.</h2>
            <p className="mt-5 text-base leading-relaxed text-theme-secondary">
              Established in 2015, Berkeley Square Capital is a London-based real estate and property finance company specialising in property acquisition, bridging finance, investment advisory, and property management.
            </p>
            <p className="mt-4 text-base leading-relaxed text-theme-secondary">
              The company provides fast, flexible, and tailored funding solutions for investors, developers, and private clients, helping them secure opportunities in the UK and selected international markets. Its services cover the entire property investment journey, from sourcing and financing to acquisition and ongoing asset management.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <figure>
              <blockquote className="display text-2xl leading-snug text-theme-primary">
                “A trusted partner delivering efficient, client-focused solutions designed to support long-term property investment success.”
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-theme-primary">Group Positioning</figcaption>
            </figure>
            <dl className="mt-8 text-sm">
              <DetailRow label="Corporate Entity" value={company.legalName} />
              <DetailRow label="Headquarters" value="Mayfair, London W1J" />
              <DetailRow label="Years Operating" value="11+ Years (Est. 2015)" />
            </dl>
          </div>
        </section>

        {/* Next step */}
        <ClosingSection
          eyebrow="Speak with our Mayfair Team"
          title="Ready to structure your property acquisition or funding?"
          description="Arrange a confidential consultation with our London Mayfair team or international desk."
        >
          <ButtonLink href="/contact" className="justify-center">
            Contact London Office <ArrowRight size={18} />
          </ButtonLink>
        </ClosingSection>
      </div>
    </main>
  );
}

function FlagImages({ country, flags }: { country: string; flags: string[] }) {
  return (
    <span className="flex shrink-0 items-center -space-x-1">
      {flags.map((flag) => (
        <img
          key={flag}
          src={`https://flagcdn.com/w40/${flag}.png`}
          srcSet={`https://flagcdn.com/w80/${flag}.png 2x`}
          alt={`${country} flag`}
          width={24}
          height={16}
          className="h-4 w-6 rounded-[1px] object-cover"
          loading="lazy"
        />
      ))}
    </span>
  );
}
