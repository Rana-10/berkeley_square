import { DashList, DetailRow, EditorialRow, SectionIntro, TextLink, editorialSectionClass } from "@/components/ui/Editorial";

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
    <section className={editorialSectionClass} id="specialist-divisions">
      <SectionIntro
        eyebrow="Core Lending Disciplines"
        title="Specialist Financial Solutions"
        description="Berkeley Square Capital delivers targeted lending across four distinct property finance disciplines. Each facility is custom-structured by dedicated sector specialists."
      />

      <div className="mt-12 border-t border-theme-primary">
        {financialSpecialists.map((spec) => (
          <EditorialRow
            key={spec.id}
            intro={
              <>
                <h3 className="display text-2xl leading-tight text-theme-primary sm:text-3xl">{spec.title}</h3>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-theme-primary">{spec.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-theme-secondary sm:text-base">{spec.overview}</p>
              </>
            }
            details={
              <>
                <dl className="text-sm">
                  <DetailRow label="Facility Size" value={spec.facilityRange} />
                  <DetailRow label="Gearing" value={spec.maxLtv} />
                  <DetailRow label="Timeline" value={spec.speed} />
                </dl>
                <h4 className="mt-8 text-sm font-semibold text-theme-primary">Capabilities</h4>
                <DashList items={spec.highlights} />
              </>
            }
            action={<TextLink href={`/loan-application?type=${spec.loanTypeParam}`}>{spec.ctaText}</TextLink>}
          />
        ))}
      </div>
    </section>
  );
}
