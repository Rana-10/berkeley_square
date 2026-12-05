import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDownRight, Mail, Phone } from "lucide-react";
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
    contact: { email: "Sk@bsqcap.com" }
  },
  pravin: {
    id: "pravin-shah",
    name: "Pravin Shah",
    role: "FCA Regulated Adviser"
  },
  jawad: {
    id: "jawad-sardar",
    name: "Jawad Sardar",
    contact: { email: "Js@bsqcap.com" }
  },
  harry: {
    id: "harry",
    name: "Harry",
    role: "Lettings & Sales Director",
    contact: { email: "harry@bsqcap.com", phone: "+447445866122", phoneLabel: "+44 7445866122" }
  }
};

type Leader = {
  id: string;
  name: string;
  role?: string;
  contact?: { email: string; phone?: string; phoneLabel?: string };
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
            <a href={`mailto:${contact.email}`} className="focus-ring inline-flex min-h-11 items-center gap-2 font-semibold text-button hover:underline">
              <Mail size={16} aria-hidden="true" /> {contact.email}
            </a>
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="focus-ring inline-flex min-h-11 items-center gap-2 font-semibold text-button hover:underline">
                <Phone size={16} aria-hidden="true" /> {contact.phoneLabel}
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

        </div>
      </div>
    </main>
  );
}
