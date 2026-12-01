import { DashList, DetailRow, SectionIntro, TextLink } from "@/components/ui/Editorial";

export const financialSpecialists = [
  {
    id: "bridging-loan-specialist",
    title: "Bridging Loan Specialist",
    tagline: "Ultra-Fast Liquidity & Time-Critical Property Acquisition",
    facilityRange: "£100k – £100M",
    maxLtv: "Up to 80% LTV",
    speed: "Drawdown within 14 days",
    overview:
      "Market-leading bridging finance engineered for fast execution. Renowned for completing transactions when conventional lenders cannot meet critical deadlines.",
    highlights: [
      "2nd charge facility security structures",
      "Auction purchases with guaranteed completion pathways",
      "100% rolled-up interest options (no monthly servicing required)",
      "Cross-collateralisation & foreign national HNWI structures"
    ],
    ctaText: "Apply for Bridging Finance",
    loanTypeParam: "bridging"
  },
  {
    id: "commercial-finance-specialist",
    title: "Commercial Finance Specialist",
    tagline: "Prime Offices, Mixed-Use Freeholds, Retail & Industrial Assets",
    facilityRange: "£250k – £50M+",
    maxLtv: "Up to 75% LTV",
    speed: "Term sheet in 24–48 hrs",
    overview:
      "Structured commercial property debt across owner-occupier, investment commercial, and semi-commercial assets across London and UK gateway hubs.",
    highlights: [
      "Prime office buildings, industrial parks & logistics facilities",
      "Mixed-use development portfolios & high street commercial",
      "Commercial portfolio refinancing & equity release lines",
      "Interest-only and capital-and-interest long-term debt"
    ],
    ctaText: "Structure Commercial Debt",
    loanTypeParam: "commercial"
  },
  {
    id: "development-finance-specialist",
    title: "Development Finance Specialist",
    tagline: "Ground-Up New Builds, Heavy Refurbishments & Conversions",
    facilityRange: "£100M+",
    maxLtv: "Up to 70% LTGDV / 88% LTC",
    speed: "Staged QS drawdowns",
    overview:
      "Comprehensive development funding solutions supporting developers from planning through construction, fit-out, and exit refinancing.",
    highlights: [
      "Senior, stretched senior & mezzanine development tranches",
      "Permitted Development (Class MA) & airspace additions",
      "Staged tranche drawdowns aligned with QS monitoring reports",
      "Developer exit bridging to allow orderly unit sales"
    ],
    ctaText: "Finance Development Project",
    loanTypeParam: "development"
  },
  {
    id: "buy-to-let-mortgage-specialist",
    title: "Buy-to-Let Mortgage Specialist",
    tagline: "Prime Portfolios, HMOs, MUFBs & Expat/Offshore SPV Facilities",
    facilityRange: "£150k – £20M+",
    maxLtv: "Up to 80% LTV",
    speed: "Fixed & tracker lines",
    overview:
      "Tailored mortgage solutions for residential landlords, professional property investors, and international buyers expanding UK rental portfolios.",
    highlights: [
      "HMOs (Houses in Multiple Occupation) & Multi-Unit Freehold Blocks (MUFBs)",
      "UK Limited Company (SPV), LLP, & offshore trust borrowing",
      "Expat & foreign national investor mortgage pathways",
      "Portfolio aggregation & large-scale capital refinancing"
    ],
    ctaText: "Explore Buy-to-Let Mortgages",
    loanTypeParam: "mortgage"
  }
];

export function FinancialSpecialistsGrid() {
  return (
    <section className="container py-8 sm:py-10" id="specialist-divisions" aria-labelledby="specialist-finance-title">
      <SectionIntro
        id="specialist-finance-title"
        eyebrow="Core Lending Disciplines"
        title="Specialist Financial Solutions"
        description="Berkeley Square Capital delivers targeted lending across four distinct property finance disciplines. Each facility is custom-structured by dedicated sector specialists."
      />

      <div className="mt-6 border-t-2 border-button">
        {financialSpecialists.map((spec) => (
          <article
            key={spec.id}
            className="grid gap-3 border-b border-theme-border py-4 md:grid-cols-2 md:gap-x-6 lg:grid-cols-[1.2fr_0.85fr_1.2fr]"
            aria-labelledby={spec.id}
          >
            <div className="md:row-span-2 lg:row-span-1">
              <h3 id={spec.id} className="display text-xl leading-tight text-theme-primary sm:text-2xl">{spec.title}</h3>
              <p className="mt-1.5 text-sm font-semibold leading-snug text-button">{spec.tagline}</p>
              <p className="mt-1.5 text-base leading-normal text-theme-secondary">{spec.overview}</p>
            </div>

            <dl className="self-start bg-theme-page-alt px-3 text-sm [&>div]:gap-3 [&>div]:py-2 [&>div:first-child]:border-t-0 [&>div:last-child]:border-b-0 md:col-start-2 lg:row-span-2">
              <DetailRow label="Facility Size" value={spec.facilityRange} />
              <DetailRow label="Gearing" value={spec.maxLtv} />
              <DetailRow label="Timeline" value={spec.speed} />
            </dl>

            <div className="md:col-start-2 lg:col-start-3 lg:row-span-2 [&_ul]:mt-2 [&_ul]:space-y-1.5">
              <h4 className="text-sm font-semibold text-theme-primary">Capabilities</h4>
              <DashList items={spec.highlights} />
            </div>

            <div className="md:col-start-1 lg:row-start-2">
              <TextLink href={`/loan-application?type=${spec.loanTypeParam}`}>{spec.ctaText}</TextLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
