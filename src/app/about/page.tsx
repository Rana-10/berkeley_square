import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDownRight, Linkedin, Mail, Phone } from "lucide-react";
import styles from "../page-hero.module.css";

export const metadata: Metadata = {
  title: "About Us | Berkeley Square Capital",
  description:
    "Meet the leadership team at Berkeley Square Capital based at Berkeley Square House, Mayfair London W1J 6BD."
};

const leadership = {
  sardar: {
    id: "sardar-shafquat-khan",
    name: "Sardar Shafquat Khan",
    role: "CEO of Berkeley Square Capital",
    contact: { email: "Sk@bsqcap.com", linkedin: "https://www.linkedin.com/in/sardar-shafquat-khan-b36989201" }
  },
  pravin: {
    id: "pravin-shah",
    name: "Pravin Shah",
    role: "FCA Regulated Adviser",
    contact: { linkedin: "https://www.linkedin.com/in/pravin-shah-245359b" }
  },
  jawad: {
    id: "jawad-sardar",
    name: "Jawad Sardar",
    contact: { email: "Js@bsqcap.com", linkedin: "https://www.linkedin.com/in/jawadsardar1" }
  },
  harry: {
    id: "harry",
    name: "Harry",
    role: "Lettings & Sales Director",
    contact: { email: "harry@bsqcap.com", phone: "+447445866122", phoneLabel: "+44 7445866122" }
  },
  matthew: {
    id: "matthew-goddard",
    name: "Matthew JP Goddard FLD",
    contact: { email: "matt@bsqcap.com", linkedin: "https://www.linkedin.com/in/matthew-goddard-0937912" }
  },
  vicky: {
    id: "vicky-tice",
    name: "Vicky Tice",
    role: "Head of Sales at Berkeley Square Capital (London) Ltd",
    contact: { email: "Vicky@bsqcap.com", phone: "+447908161752", phoneLabel: "+44 7908 161 752" }
  }
};

type Leader = {
  id: string;
  name: string;
  role?: string;
  contact?: { email?: string; phone?: string; phoneLabel?: string; linkedin?: string };
};

function LeadershipProfile({ leader, children }: { leader: Leader; children: ReactNode }) {
  const { id, name, role, contact } = leader;
  return (
    <article
      id={id}
      aria-labelledby={`${id}-name`}
      tabIndex={-1}
      className="grid scroll-mt-[calc(var(--office-header-height)+1rem)] grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-x-3 gap-y-3 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-5 sm:py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-7"
    >
      <div className="relative aspect-square overflow-hidden bg-theme-subtle sm:row-span-2 sm:aspect-[4/5]">
        <Image src={`/images/team/${id}.jpg`} alt={name} fill unoptimized className="object-cover object-top" />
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
            Berkeley Square Capital is led by experienced professionals in investment, capital raising and international business, operating from Berkeley Square House, Mayfair.
          </p>
        </div>
      </header>

      <section aria-labelledby="about-company-title" className="container pt-8 sm:pt-10">
        <div className="grid gap-3 pb-3 sm:pb-5 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-7">
          <h2 id="about-company-title" className="eyebrow text-button">Our company</h2>
          <p className="max-w-[68ch] text-lg leading-relaxed text-theme-primary sm:text-xl">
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
              Sardar Shafquat Khan is an accomplished entrepreneur, international finance expert and visionary business leader. A professional, he is the CEO of Berkeley Square Capital and spearheads a diverse group of companies across finance and investment.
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

          <LeadershipProfile leader={leadership.harry}>
            <p>
              As Lettings &amp; Sales Director at Berkeley Square Capital (London) Ltd, Harry lead our residential lettings, sales, and investment division from our Mayfair base at Berkeley Square House W1J 6BD
            </p>
            <p>
              Harry manage a growing portfolio across Greater London, with core focus on Central London. My role is to ensure landlords achieve maximum yield with minimum void periods, and buyers and investors secure high-performing assets.
            </p>
            <div>
              <p className="font-semibold text-theme-primary">Expertise:</p>
              <ul className="mt-3 space-y-3">
                <li className="text-sm sm:text-base">
                  <strong className="text-theme-primary">Lettings &amp; Management:</strong> Full tenant sourcing, referencing, ASTs, deposit compliance, rent collection, maintenance coordination, and full legal compliance including EPC, EICR, Gas Safety, and HMO licensing.
                </li>
                <li className="text-sm sm:text-base">
                  <strong className="text-theme-primary">Sales &amp; Acquisitions:</strong> Accurate market valuations, strategic marketing on Rightmove &amp; Zoopla, off-market disposals, negotiation, and end-to-end sales progression working closely with solicitors and lenders to achieve fast exchanges.
                </li>
                <li className="text-sm sm:text-base">
                  <strong className="text-theme-primary">Investor Relations:</strong> Advising UK and international investors from the Middle East and Asia on buy-to-let, HMO conversion, and portfolio growth — consistently delivering 6-8% net yields.
                </li>
              </ul>
            </div>
            <p>
              With a results-driven approach strong investor network, I am committed to making BSQCAP the trusted name for property investment and management in London.
            </p>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.matthew}>
            <p>
              Corporate Finance professional with 30+ years working in Trade &amp; Export Finance; Asset Finance &amp; Asset Based Lending sectors. Co-Founding MD of GMAC (UK) Asset Finance and Landsbanki Equipment Finance. Co-founding director of Ex Works Capital&rsquo;s London office, specialising in working capital bridges. Most recently Head of Origination for Scipion Capital, a Trade Finance private debt fund.
            </p>
            <p>
              Experience of International Asset Finance &amp; ABL funding of corporate assets; Structured &amp; Leverage Finance; Trade &amp; Export Finance global facilities, including non-domestic Receivables funding and Supply Chain Finance; Restructure &amp; Turnaround Finance; Project Finance; Corporate Auctioneering; Valuation &amp; Asset repatriation &amp; Disposals.
            </p>
            <p>
              Experience in the establishment and management of corporate finance businesses and building their sales portfolios through transacting in the UK, USA, EMEA and Far Eastern regions, with extensive senior level relationships in the banking and industrial sectors.
            </p>
            <p>
              Track record of sales &amp; management positions within respected global banks, financial institutions and industrial groups in the UK, Europe, USA, and Australia.
            </p>
            <p>
              Member of the Turnaround Management Association; London Trade Roundtable; ITFA: Chartered Institute for Securities &amp; Investment; Institute of Export; British Exporters Association and the African Business Trade Association. FCA Registered person.
            </p>
            <p>
              Educated at The Latymer Grammar School, London and gained a Finance &amp; Leasing Degree from London City University.
            </p>
            <div>
              <p className="font-semibold text-theme-primary">Non-Executive Directorate &amp; Board Advisory Positions:</p>
              <ul className="mt-3 space-y-2">
                {[
                  "Accu Holding AG, Switzerland – NED (Sep 2012 – April 2016)",
                  "Overseas Development Corporation, USA – NED (Dec 2022 – Mar 2025)",
                  "Saints International, Nigeria – NED/Trade Finance Advisor (from Jul 2024)",
                  "Key Finance Ltd, UK – NED/Corporate Finance Advisor (from Jan 2025)",
                  "African Business Trade Association, UK – Advisory Board (from Jun 2025)",
                  "Waypoint Commodities, UK – NED/Trade Finance Advisor (from Jul 2025)",
                  "Asset Arc, Lux – Advisor to the trade fund (from May 2026)"
                ].map((position) => (
                  <li key={position} className="flex gap-3 text-sm sm:text-base">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-legacy-red" />
                    <span>{position}</span>
                  </li>
                ))}
              </ul>
            </div>
          </LeadershipProfile>

          <LeadershipProfile leader={leadership.vicky}>
            <p>
              Vicky Tice is Head of Sales at Berkeley Square Capital (London) Ltd, leading the residential sales and investment acquisitions.
            </p>
            <p>
              With extensive expertise across London&apos;s residential market, Vicky specializes in accurate property valuations, strategic sales marketing, and high-value negotiations to achieve best-in-market results for vendors and investors.
            </p>
          </LeadershipProfile>

        </div>
      </div>
    </main>
  );
}
