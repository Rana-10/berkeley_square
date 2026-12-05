import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceCta, ServiceHero, ServiceProcess } from "@/components/sections/ServiceLanding";

export const metadata: Metadata = {
  title: "Advisory",
  description:
    "Advisory from Berkeley Square Capital: investor readiness, fundraising documentation, capital introductions, business finance, trade finance access, and export credit and development finance."
};

type AdvisoryService = {
  /** Anchor the main menu links to */
  id: string;
  title: string;
  text: string;
  /** Optional labelled note, e.g. "Who it suits" */
  note?: { label: string; text: string };
  link?: { label: string; href: string };
};

type AdvisoryGroup = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  services: AdvisoryService[];
};

const overview = [
  { title: "Raising capital", text: "Investor readiness, fundraising documents and capital introductions.", href: "#raising-capital" },
  { title: "Finance", text: "Business finance, trade finance access, export credit and development finance.", href: "#finance" },
  { title: "Markets & relationships", text: "International expansion, government relations and commodity deal-making." },
  { title: "Safeguarding", text: "Commercial agreements and compliance that stand up to due diligence." }
];

const groups: AdvisoryGroup[] = [
  {
    id: "raising-capital",
    eyebrow: "Raising capital",
    title: "Ready for investors, and in front of the right ones.",
    intro: "We take early-stage propositions to the standard serious investors expect, then make the introductions.",
    services: [
      {
        id: "investor-readiness",
        title: "Investor Readiness",
        text: "Taking undercooked propositions to a standard investors can test: market sizing, competitor and customer analysis, positioning and route to market, with every figure sourced.",
        note: { label: "Who it suits", text: "Early-stage founders preparing for their first institutional or angel conversations." }
      },
      {
        id: "fundraising-documentation",
        title: "Fundraising Documentation",
        text: "Information memoranda, pre-money valuation, data room build and pitch narrative for seed rounds, including SEIS and EIS raises.",
        note: { label: "What you receive", text: "An investor-ready document set that answers the questions investors ask before they ask them." }
      },
      {
        id: "capital-introductions",
        title: "Capital Introductions",
        text: "Connecting businesses and projects with investors, funders and strategic partners across the UK, the Gulf, South Asia and Africa, based on relationships rather than cold outreach."
      }
    ]
  },
  {
    id: "finance",
    eyebrow: "Finance",
    title: "The right funding, on terms that fit.",
    intro: "Debt, trade and development finance, structured and placed through our lender and funder network.",
    services: [
      {
        id: "general-business-finance",
        title: "General Business Finance",
        text: "Advising on the right mix of debt and equity, preparing businesses for lender scrutiny, and introducing them to working capital, purchase order, asset-backed and acquisition finance."
      },
      {
        id: "trade-finance-access",
        title: "Trade Finance Access",
        text: "Structuring and placing trade finance through our funder network: letters of credit, pre-export finance, receivables and inventory finance, and commodity-backed facilities.",
        link: { label: "See our Trade Finance services", href: "/trade-finance" }
      },
      {
        id: "export-credit-development-finance",
        title: "Export Credit & Development Finance",
        text: "Positioning overseas projects for support from export credit agencies such as UK Export Finance, and from development finance institutions, particularly in Pakistan and other emerging markets."
      }
    ]
  }
];

const steps = [
  { title: "Initial review", text: "We look at the business, the funding need and the timetable to see what is achievable." },
  { title: "Structuring", text: "We shape the facility or raise around cash flow, security and the investors best suited to it." },
  { title: "Funder introduction", text: "We present the opportunity to the banks, funds and investors most likely to support it." },
  { title: "Execution", text: "We manage terms, due diligence and documentation through to completion." }
];

const enquiryHref = "/appointment?service=Advisory";
/** Services are numbered on from one section to the next: 01–03, 04–06 */
const firstNumber = groups.map((_, index) => groups.slice(0, index).reduce((total, group) => total + group.services.length, 1));
const anchorOffset = "scroll-mt-[calc(var(--office-header-height)+1.5rem)]";

export default function AdvisoryPage() {
  return (
    <main className="bg-theme-page pt-[var(--office-header-height)] lining-nums">
      <ServiceHero
        eyebrow="Advisory"
        title="From investable proposition to funded deal."
        intro="Senior advice for founders, companies and project sponsors: getting ready for investors, raising capital, securing finance and opening doors across the UK, the Gulf, South Asia and Africa."
        enquiryHref={enquiryHref}
        enquiryLabel="Discuss your plans"
      />

      {/* Overview of the four areas */}
      <section id="services" aria-label="Advisory services" className={`container py-10 sm:py-14 ${anchorOffset}`}>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map((area) => {
            const body = (
              <>
                <h2 className="display text-xl leading-snug text-theme-primary">{area.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{area.text}</p>
              </>
            );
            return (
              <li key={area.title} className="border-t border-theme-primary pt-4">
                {area.href ? (
                  <a href={area.href} className="focus-ring group block [&_h2]:transition-colors [&_h2]:group-hover:text-button">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {groups.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className={`${anchorOffset} ${groupIndex % 2 === 0 ? "border-y border-theme-border bg-theme-surface" : ""}`}
        >
          <div className="container py-14 sm:py-20">
            <p className="eyebrow !text-button">{group.eyebrow}</p>
            <h2 id={`${group.id}-title`} className="display mt-3 max-w-[24ch] text-3xl leading-tight text-theme-primary sm:text-4xl">
              {group.title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-theme-secondary">{group.intro}</p>
            <ol className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
              {group.services.map((service, serviceIndex) => {
                const number = firstNumber[groupIndex] + serviceIndex;
                return (
                  <li key={service.id} id={service.id} className={`flex flex-col border-t border-theme-primary pt-5 ${anchorOffset}`}>
                    <span className="font-mono text-xs font-semibold text-button">{String(number).padStart(2, "0")}</span>
                    <h3 className="display mt-3 text-xl leading-snug text-theme-primary sm:text-2xl">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-theme-secondary">{service.text}</p>
                    {service.note && (
                      <div className="mt-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-theme-primary">{service.note.label}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-theme-secondary">{service.note.text}</p>
                      </div>
                    )}
                    {service.link && (
                      <Link
                        href={service.link.href}
                        className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-button underline decoration-legacy-red decoration-1 underline-offset-[6px]"
                      >
                        {service.link.label} <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ))}

      <ServiceProcess steps={steps} />
      <ServiceCta
        title="Planning a raise or an acquisition?"
        text="Share the outline and our team will come back with how it could be funded."
        label="Speak to the team"
        enquiryHref={enquiryHref}
      />
    </main>
  );
}
