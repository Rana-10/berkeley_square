import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDownRight, Linkedin, Mail, Phone } from "lucide-react";
import styles from "../service-page.module.css";

export const metadata: Metadata = {
  title: "About Us | Berkeley Square Capital",
  description:
    "Meet the leadership team at Berkeley Square Capital based at Berkeley Square House, Mayfair London W1J 6BD."
};

const leadership = {
  sardar: {
    id: "sardar-shafquat-khan",
    name: "Sardar Shafquat Khan",
    role: "CEO",
    contact: { email: "Sk@bsqcap.com", linkedin: "https://www.linkedin.com/in/sardar-shafquat-khan-b36989201" }
  },
  jawad: {
    id: "jawad-sardar",
    name: "Jawad Sardar",
    role: "Director of International Trade & Finance",
    contact: { email: "Js@bsqcap.com", linkedin: "https://www.linkedin.com/in/jawadsardar1" }
  },
  vicky: {
    id: "vicky-tice",
    name: "Vicky Tice",
    // Close-up portrait: centre it in the square phone frame so the face is not cut off
    photoPosition: "object-center sm:object-top",
    role: "Head of Sales",
    contact: { email: "Vicky@bsqcap.com", phone: "+447908161752", phoneLabel: "+44 7908 161 752" }
  },
  matthew: {
    id: "matthew-goddard",
    name: "Matthew JP Goddard FLD",
    role: "Head of Trade Finance",
    contact: { email: "matt@bsqcap.com", linkedin: "https://www.linkedin.com/in/matthew-goddard-0937912" }
  },
  harry: {
    id: "harry",
    name: "Harry",
    role: "Head of Business Development",
    contact: { email: "harry@bsqcap.com", phone: "+447445866122", phoneLabel: "+44 7445866122" }
  },
  pravin: {
    id: "pravin-shah",
    name: "Pravin Shah",
    role: "Senior Advisor",
    contact: { linkedin: "https://www.linkedin.com/in/pravin-shah-245359b" }
  }
};

type Leader = {
  id: string;
  name: string;
  role?: string;
  /** Image crop for this photo; defaults to keeping the top of the photo */
  photoPosition?: string;
  contact?: { email?: string; phone?: string; phoneLabel?: string; linkedin?: string };
};

function LeadershipProfile({ leader, children }: { leader: Leader; children: ReactNode }) {
  const { id, name, role, contact, photoPosition = "object-top" } = leader;
  return (
    <article
      id={id}
      aria-labelledby={`${id}-name`}
      tabIndex={-1}
      className="grid scroll-mt-[calc(var(--office-header-height)+1rem)] grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-x-3 gap-y-3 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-5 sm:py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-7"
    >
      <div className="relative aspect-square overflow-hidden bg-theme-subtle sm:row-span-2 sm:aspect-[4/5]">
        <Image src={`/images/team/${id}.jpg`} alt={name} fill unoptimized className={`object-cover ${photoPosition}`} />
      </div>
      <header className="self-center sm:self-start">
        <h2 id={`${id}-name`} className="display text-2xl leading-tight text-theme-primary sm:text-3xl">{name}</h2>
        {role && <p className="mt-1 text-sm font-semibold text-button">{role}</p>}
      </header>
      <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
        <div className="max-w-[68ch] space-y-3 text-base leading-relaxed text-theme-secondary">
          {children}
        </div>
        {contact && (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-theme-border pt-1 text-sm">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="focus-ring inline-flex min-h-11 items-center gap-2 font-semibold text-button hover:underline">
                <Mail size={16} aria-hidden="true" /> {contact.email}
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="focus-ring inline-flex min-h-11 items-center gap-2 font-semibold text-button hover:underline">
                <Phone size={16} aria-hidden="true" /> {contact.phoneLabel}
              </a>
            )}
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-11 items-center gap-2 font-semibold text-button hover:underline">
                <Linkedin size={16} aria-hidden="true" /> LinkedIn<span className="sr-only"> profile of {name} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-theme-surface pt-[var(--office-header-height)]">
      <header className={styles.hero}>
        <Image src="/images/editorial/mayfair.webp" alt="" fill priority unoptimized className={styles.heroImage} />
        <div className="container relative py-7 sm:py-10">
          <p className={styles.heroLabel}>Mayfair, London</p>
          <h1 className="display mt-2 text-4xl leading-tight sm:text-5xl">About Us</h1>
          <p className="mt-3 max-w-[57ch] text-base leading-relaxed text-white/90">
            Berkeley Square Capital is led by experienced professionals across finance, real estate, property development, investment, and capital advisory, operating from Berkeley Square House, Mayfair.
          </p>
        </div>
      </header>

      <section aria-labelledby="about-company-title" className="container pt-8 sm:pt-10">
        <div className="pb-4 sm:pb-6">
          <h2 id="about-company-title" className="eyebrow mb-2 text-button">Our company</h2>
          <p className="max-w-[68ch] border-t-2 border-button pt-4 text-base leading-relaxed text-theme-secondary">
            Berkeley Square Capital is a premier global real estate and financial services company, dedicated to delivering bespoke solutions in property investment, financing, and mortgage services. With a strong international presence and a deep understanding of diverse markets, we cater to individuals, investors, and institutions seeking strategic real estate opportunities and innovative financial products.
          </p>
        </div>
      </section>

      <div className="container grid gap-5 pb-8 pt-5 sm:pb-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-7">
        <nav aria-label="Leadership team" className="self-start lg:sticky lg:top-[calc(var(--office-header-height)+1rem)]">
          <p className="eyebrow mb-2 text-button">Leadership team</p>
          <ul className="grid grid-cols-2 border-t-2 border-button lg:grid-cols-1">
            {Object.values(leadership).map(({ id, name }) => (
              <li key={id} className="border-b border-theme-border">
                <a href={`#${id}`} className="focus-ring flex min-h-11 items-center justify-between gap-2 px-2 py-1.5 text-sm font-semibold text-theme-primary hover:bg-theme-page-alt hover:text-button lg:px-0">
                  {name}
                  <ArrowDownRight size={15} className="shrink-0 text-button" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="divide-y divide-theme-border border-y border-theme-border [&>article:first-child]:pt-4">
          <LeadershipProfile leader={leadership.sardar}>
            <p>
              Sardar Shafquat Khan is an accomplished entrepreneur, international finance expert and visionary business leader. A professional, he is the CEO of Berkeley Square Capital and spearheads a diverse portfolio of companies across finance, real estate, property development and investment.
            </p>
            <p>
              Having served as President of the UK Pakistan Chamber of Commerce and Industry, he brings considerable expertise in international trade, strategic partnerships and cross-border investments.
            </p>
            <p>
              From the world of global investment banking to building a multifaceted business portfolio, his journey reflects entrepreneurial foresight, financial acumen and dynamic leadership.
            </p>
            <p>
              A passionate philanthropist and founder of the Sardar Foundation, he believes that true success lies not only in creating wealth but also in creating opportunities that transform lives.
            </p>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.jawad}>
            <p>
              A Former UK Government Trade &amp; Investment specialist who over the last 10 years has advised national and local governments, C-level executives, ambassadors, trade commissioners, and ministers on private sector development, international trade Policy, FTA&apos;s, market capitalisation, G2G relations, B2G and B2B opportunities, ODI &amp; FDI, and market expansion. Having managed and overseen projects across 4 continents with collective worth over £500 million.
            </p>
            <p>
              Jawad specialises in critical minerals and associated commodities, cross border trade, strategic advisory in frontier markets and supply chain constraints.
            </p>
            <p>
              As an angel investor has invested into 8 of the fastest growing (top 15 by valuation) technology start-ups in Pakistan and holds advisory positions for start-ups in the UK and Pakistan.
            </p>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.vicky}>
            <p>
              Vicky Tice is Head of Sales at Berkeley Square Capital (London) Ltd, leading the residential sales and investment acquisitions.
            </p>
            <p>
              With extensive expertise across London&apos;s residential market, Vicky specializes in accurate property valuations, strategic sales marketing, and high-value negotiations to achieve best-in-market results for vendors and investors.
            </p>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.matthew}>
            <p>
              Matthew is a corporate finance professional with more than 30 years in trade and export finance, asset finance and asset-based lending. He was co-founding MD of GMAC (UK) Asset Finance and Landsbanki Equipment Finance, co-founded Ex Works Capital&rsquo;s London office and was most recently Head of Origination at Scipion Capital, a trade finance private debt fund.
            </p>
            <p>
              He has built and managed corporate finance businesses transacting across the UK, USA, EMEA and the Far East, with senior relationships throughout banking and industry, and holds several non-executive and advisory board positions in trade finance.
            </p>
            <p>
              Matthew is an FCA registered person and a member of the Turnaround Management Association, ITFA and the Institute of Export. He holds a Finance &amp; Leasing degree from London City University.
            </p>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.harry}>
            <p>
              Harry is Head of Business Development at Berkeley Square Capital (London) Ltd, leading the residential lettings, sales and investment division from Berkeley Square House, Mayfair.
            </p>
            <p>
              He manages a growing portfolio across Greater London, with a focus on Central London, covering lettings and property management, full legal compliance, valuations, marketing and sales progression through to exchange.
            </p>
            <p>
              Harry advises UK and international investors from the Middle East and Asia on buy-to-let, HMO conversion and portfolio growth, consistently delivering net yields of 6&ndash;8%.
            </p>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.pravin}>
            <p>
              Pravin is a FCA regulated Adviser with over 30 years + experience who helps entrepreneurs, shareholders, founders, raise capital and provide global JV opportunities for most businesses.
            </p>
            <p>
              Pravin strategically advises &amp; positions large corporations on infrastructure and communications and has successfully partnered with a global Data Center EPC Contractor and facilitated the necessary support to commence the projects.
            </p>
            <p>
              Pravin is particularly effective in bringing the right investor, talent or resources to a company or a deal to make a successful outcome.
            </p>
          </LeadershipProfile>

        </div>
      </div>
    </main>
  );
}
