import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { editorialMainClass } from "@/components/ui/Editorial";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us & Executive Leadership | Berkeley Square Capital",
  description:
    "Meet the leadership team at Berkeley Square Capital. Led by CEO Sardar Shafquat Khan from Berkeley Square House, Mayfair London W1J, driving international finance, prime real estate, lettings, and capital advisory."
};

export default function AboutPage() {
  return (
    <main className={editorialMainClass}>
      <div className="container pb-28">
        {/* =========================================================
            1. PAGE HERO / LEADERSHIP DESK INTRO
        ========================================================= */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-legacy-red/20 bg-legacy-red/5 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-legacy-red">
              <Building2 className="h-3.5 w-3.5" />
              Mayfair Executive Directorate
            </span>
            <span className="text-xs font-medium text-theme-muted">
              Berkeley Square House, London W1J 6BD
            </span>
          </div>

          <h1 className="display mt-6 text-4xl leading-[1.08] text-theme-primary sm:text-5xl lg:text-6xl">
            Executive Leadership &amp; Strategic Advisory.
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-theme-secondary sm:text-lg lg:text-xl">
            Headquartered in Mayfair, London, Berkeley Square Capital is led by seasoned international
            finance practitioners, FCA-regulated advisers, and prime property directors. We advise
            private clients, family offices, and institutional investors on cross-border capital,
            prime acquisitions, lettings governance, and high-yielding real estate portfolios.
          </p>

          {/* Trust credentials bar */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-y border-theme-border py-6 sm:grid-cols-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-theme-muted">Headquarters</p>
              <p className="display mt-1 text-lg font-semibold text-theme-primary">Mayfair, London</p>
              <p className="text-xs text-theme-muted">Berkeley Square House</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-theme-muted">Heritage</p>
              <p className="display mt-1 text-lg font-semibold text-theme-primary">Est. 2015</p>
              <p className="text-xs text-theme-muted">11+ Years Institutional Track Record</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-theme-muted">Governance</p>
              <p className="display mt-1 text-lg font-semibold text-theme-primary">FCA Regulated</p>
              <p className="text-xs text-theme-muted">Senior Advisory Framework</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-theme-muted">Portfolio Net Yield</p>
              <p className="display mt-1 text-lg font-semibold text-theme-primary">6% – 8%</p>
              <p className="text-xs text-theme-muted">Delivered Across London</p>
            </div>
          </div>
        </header>

        {/* =========================================================
            2. CEO SPOTLIGHT: SARDAR SHAFQUAT KHAN
        ========================================================= */}
        <section className="mt-20 lg:mt-28">
          <div className="overflow-hidden rounded-3xl border border-theme-border bg-theme-surface/70 p-8 shadow-[0_12px_40px_rgba(24,24,24,0.04)] backdrop-blur-sm lg:p-12">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Photo Column */}
              <div className="lg:col-span-5">
                <div className="group relative mx-auto max-w-md overflow-hidden rounded-2xl border border-theme-border bg-theme-subtle shadow-lg">
                  <div className="aspect-[4/5] w-full relative">
                    <Image
                      src="/images/team/sardar-shafquat-khan.jpg"
                      alt="Sardar Shafquat Khan - CEO of Berkeley Square Capital"
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      priority
                    />
                  </div>
                  {/* Floating role badge */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-black/60 p-3.5 backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]">
                      Chief Executive Officer &amp; Founder
                    </p>
                    <p className="text-sm font-medium text-white/90">
                      Berkeley Square Capital
                    </p>
                  </div>
                </div>

                {/* Key Affiliations & Accreditations */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center gap-2.5 rounded-lg border border-theme-border/60 bg-theme-page/60 px-3.5 py-2 text-xs font-medium text-theme-primary">
                    <Award className="h-4 w-4 shrink-0 text-legacy-red" />
                    <span>Former President, UK Pakistan Chamber of Commerce &amp; Industry</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-theme-border/60 bg-theme-page/60 px-3.5 py-2 text-xs font-medium text-theme-primary">
                    <Globe2 className="h-4 w-4 shrink-0 text-legacy-red" />
                    <span>Global Investment Banking &amp; Cross-Border Capital Expert</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-theme-border/60 bg-theme-page/60 px-3.5 py-2 text-xs font-medium text-theme-primary">
                    <Sparkles className="h-4 w-4 shrink-0 text-legacy-red" />
                    <span>Founder, Sardar Foundation Philanthropic Trust</span>
                  </div>
                </div>
              </div>

              {/* Bio Content Column */}
              <div className="flex flex-col lg:col-span-7">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-legacy-red">
                    Executive Leadership
                  </span>
                  <h2 className="display mt-2 text-3xl font-semibold text-theme-primary sm:text-4xl lg:text-5xl">
                    Sardar Shafquat Khan
                  </h2>
                  <p className="mt-1 text-sm font-medium text-theme-muted">
                    Chief Executive Officer · Berkeley Square Capital
                  </p>
                </div>

                {/* Quote Callout */}
                <blockquote className="mt-6 rounded-2xl border-l-2 border-legacy-red bg-theme-subtle/40 py-4 pl-5 pr-4">
                  <p className="text-base italic text-theme-primary sm:text-lg">
                    &ldquo;True success lies not only in creating wealth, but also in creating opportunities
                    that transform lives and establish generational value.&rdquo;
                  </p>
                  <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-theme-muted">
                    — Sardar Shafquat Khan · Founder&apos;s Creed &amp; Sardar Foundation
                  </footer>
                </blockquote>

                {/* Detailed Biography */}
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-theme-secondary sm:text-base">
                  <p>
                    Sardar Shafquat Khan is an accomplished entrepreneur, international finance expert,
                    and visionary business leader. As Chief Executive Officer of Berkeley Square Capital,
                    he spearheads a diverse and fast-growing international portfolio across finance,
                    prime real estate, property development, and high-value strategic investment.
                  </p>
                  <p>
                    Having served as President of the UK Pakistan Chamber of Commerce and Industry,
                    he brings substantial authority and high-level diplomatic perspective to international
                    trade, cross-border capital deployment, and bilateral government and institutional partnerships.
                  </p>
                  <p>
                    From the world of global investment banking to building a multifaceted corporate enterprise,
                    his professional journey reflects entrepreneurial foresight, deep financial acumen,
                    and dynamic, disciplined leadership across the UK, Middle East, Europe, and Asia.
                  </p>
                  <p>
                    A passionate philanthropist and founder of the Sardar Foundation, Sardar Shafquat Khan
                    champions the conviction that commercial achievement should be inextricably linked
                    with transformative social impact and long-term societal empowerment.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-theme-border pt-6">
                  <ButtonLink href="/appointment?service=Executive" className="justify-center">
                    Schedule Executive Consultation <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-theme-border bg-theme-surface px-6 py-2.5 text-sm font-semibold text-theme-primary transition-colors hover:border-theme-primary hover:bg-theme-page"
                  >
                    Contact Mayfair Office
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. SENIOR DIRECTORS & SPECIALIST LEADERSHIP
        ========================================================= */}
        <section className="mt-24 lg:mt-32">
          <div className="max-w-3xl">
            <span className="eyebrow">Directorate &amp; Practice Leaders</span>
            <h2 className="display mt-3 text-3xl font-semibold text-theme-primary sm:text-4xl lg:text-5xl">
              Meet Our Specialist Directors &amp; Senior Advisers.
            </h2>
            <p className="mt-4 text-base text-theme-secondary sm:text-lg">
              Operating directly from Berkeley Square House, our executive leaders provide clients with
              hands-on transactional expertise, regulatory protection, and direct access to London&apos;s
              most lucrative residential and commercial opportunities.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* -----------------------------------------------------
                CARD 1: VICKY TICE (HEAD OF SALES)
            ----------------------------------------------------- */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-theme-border bg-theme-surface/70 shadow-[0_8px_30px_rgba(24,24,24,0.03)] backdrop-blur-sm transition-all duration-300 hover:border-theme-primary/30 hover:shadow-lg">
              {/* Photo Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-theme-subtle">
                <Image
                  src="/images/team/vicky-tice.jpg"
                  alt="Vicky Tice - Head of Sales at Berkeley Square Capital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  Residential Sales &amp; Valuations
                </div>
              </div>

              {/* Bio & Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div>
                  <h3 className="display text-2xl font-semibold text-theme-primary">
                    Vicky Tice
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-legacy-red">
                    Head of Sales
                  </p>
                  <p className="text-xs text-theme-muted">
                    Berkeley Square Capital (London) Ltd
                  </p>
                </div>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-theme-secondary">
                  <p>
                    Vicky Tice is Head of Sales at Berkeley Square Capital (London) Ltd, leading our
                    residential sales and prime investment acquisitions practice.
                  </p>
                  <p>
                    With extensive expertise across London&apos;s residential market, Vicky specializes
                    in accurate property valuations, strategic sales marketing, and high-value negotiations
                    to achieve best-in-market results for vendors and private investors alike.
                  </p>
                </div>

                {/* Core Expertise Tags */}
                <div className="mt-6 border-t border-theme-border/80 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                    Practice Focus
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      Prime Residential Sales
                    </span>
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      Accurate Market Valuations
                    </span>
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      Strategic Sales Marketing
                    </span>
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      High-Value Negotiations
                    </span>
                  </div>
                </div>

                {/* Direct Contact Actions */}
                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border border-theme-border bg-theme-page/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                      Direct Executive Contact
                    </p>
                    <div className="mt-3 space-y-2 text-xs">
                      <a
                        href="mailto:Vicky@bsqcap.com"
                        className="flex items-center gap-2.5 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-legacy-red" />
                        <span>Vicky@bsqcap.com</span>
                      </a>
                      <a
                        href="tel:+447908161752"
                        className="flex items-center gap-2.5 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-legacy-red" />
                        <span>+44 7908 161 752</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* -----------------------------------------------------
                CARD 2: PRAVIN SHAH (FCA REGULATED ADVISER)
            ----------------------------------------------------- */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-theme-border bg-theme-surface/70 shadow-[0_8px_30px_rgba(24,24,24,0.03)] backdrop-blur-sm transition-all duration-300 hover:border-theme-primary/30 hover:shadow-lg">
              {/* Photo Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-theme-subtle">
                <Image
                  src="/images/team/pravin-shah.jpg"
                  alt="Pravin Shah - FCA Regulated Adviser"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  FCA Regulated · 30+ Yrs Exp
                </div>
              </div>

              {/* Bio & Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div>
                  <h3 className="display text-2xl font-semibold text-theme-primary">
                    Pravin Shah
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-legacy-red">
                    Senior Capital &amp; JV Advisor
                  </p>
                  <p className="text-xs text-theme-muted">
                    FCA Regulated Senior Advisory Desk
                  </p>
                </div>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-theme-secondary">
                  <p>
                    Pravin is an FCA-regulated Adviser with over 30 years of premier experience helping
                    entrepreneurs, corporate shareholders, and company founders raise institutional
                    capital and structure global joint venture opportunities across diverse sectors.
                  </p>
                  <p>
                    He strategically advises and positions large corporations on critical infrastructure
                    and communications assets. He has successfully partnered with a global Data Center
                    EPC Contractor and facilitated the complete funding and institutional support required
                    to commence major projects.
                  </p>
                  <p>
                    Pravin is exceptionally effective in aligning the right institutional investors,
                    executive talent, and strategic balance-sheet resources to deliver winning deal outcomes.
                  </p>
                </div>

                {/* Core Expertise Tags */}
                <div className="mt-6 border-t border-theme-border/80 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                    Practice Focus
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      FCA Regulated Advisory
                    </span>
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      Global JV Structuring
                    </span>
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      Hyperscale Data Center EPC
                    </span>
                    <span className="rounded-md border border-theme-border bg-theme-page px-2.5 py-1 text-xs font-medium text-theme-primary">
                      Corporate Capital Raising
                    </span>
                  </div>
                </div>

                {/* Institutional Advisory Routing */}
                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border border-theme-border bg-theme-page/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                      Advisory Routing
                    </p>
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex items-center gap-2.5 font-medium text-theme-primary">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-legacy-red" />
                        <span>FCA Regulated Strategic Advisory</span>
                      </div>
                      <div className="flex items-center gap-2.5 font-medium text-theme-primary">
                        <MapPin className="h-4 w-4 shrink-0 text-legacy-red" />
                        <span>Mayfair &amp; Global Cross-Border Desk</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* -----------------------------------------------------
                CARD 3: HARRY (LETTINGS & SALES DIRECTOR)
            ----------------------------------------------------- */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-theme-border bg-theme-surface/70 shadow-[0_8px_30px_rgba(24,24,24,0.03)] backdrop-blur-sm transition-all duration-300 hover:border-theme-primary/30 hover:shadow-lg">
              {/* Photo Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-theme-subtle">
                <Image
                  src="/images/team/harry.jpg"
                  alt="Harry - Lettings & Sales Director at Berkeley Square Capital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  Mayfair Base · W1J 6BD
                </div>
              </div>

              {/* Bio & Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div>
                  <h3 className="display text-2xl font-semibold text-theme-primary">
                    Harry
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-legacy-red">
                    Lettings &amp; Sales Director
                  </p>
                  <p className="text-xs text-theme-muted">
                    Berkeley Square Capital (London) Ltd · Mayfair HQ
                  </p>
                </div>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-theme-secondary">
                  <p>
                    As Lettings &amp; Sales Director at Berkeley Square Capital (London) Ltd, Harry leads
                    our residential lettings, sales, and investment division from our Mayfair headquarters
                    at Berkeley Square House, London W1J 6BD.
                  </p>
                  <p>
                    Harry manages an extensive portfolio across Greater London with a core concentration
                    in Central London. His primary mission is ensuring landlords achieve maximum rental
                    yields with minimum void periods, while assisting buyers and institutional investors
                    in securing high-performing assets.
                  </p>
                </div>

                {/* 3 Pillars of Expertise */}
                <div className="mt-6 border-t border-theme-border/80 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                    Core Operational Expertise
                  </p>
                  <div className="mt-3 space-y-3 text-xs text-theme-secondary">
                    <div className="rounded-xl border border-theme-border/60 bg-theme-page/70 p-3">
                      <p className="font-semibold text-theme-primary">
                        1. Lettings &amp; Statutory Management
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-theme-muted">
                        Full tenant sourcing, thorough referencing, AST contracts, deposit protection,
                        automated rent collection, maintenance coordination, and complete legal compliance
                        (EPC, EICR, Gas Safety, and HMO licensing).
                      </p>
                    </div>

                    <div className="rounded-xl border border-theme-border/60 bg-theme-page/70 p-3">
                      <p className="font-semibold text-theme-primary">
                        2. Sales &amp; Strategic Acquisitions
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-theme-muted">
                        Accurate market valuations, syndication on Rightmove &amp; Zoopla, off-market
                        disposals, and expedited sales progression coordinating with solicitors and lenders.
                      </p>
                    </div>

                    <div className="rounded-xl border border-theme-border/60 bg-theme-page/70 p-3">
                      <p className="font-semibold text-theme-primary">
                        3. Investor Relations (6%–8% Net Yields)
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-theme-muted">
                        Advising UK, Middle Eastern, and Asian investors on buy-to-let, HMO conversions,
                        and portfolio expansion, consistently delivering 6%–8% net yields.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Contact Actions */}
                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border border-theme-border bg-theme-page/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-theme-muted">
                      Direct Executive Contact
                    </p>
                    <div className="mt-3 space-y-2 text-xs">
                      <a
                        href="mailto:harry@bsqcap.com"
                        className="flex items-center gap-2.5 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-legacy-red" />
                        <span>harry@bsqcap.com</span>
                      </a>
                      <a
                        href="tel:+447445866122"
                        className="flex items-center gap-2.5 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-legacy-red" />
                        <span>+44 7445866122</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* =========================================================
            4. MAYFAIR DESK & INSTITUTIONAL STANDARDS
        ========================================================= */}
        <section className="mt-24 rounded-3xl border border-theme-border bg-theme-subtle/50 p-8 lg:mt-32 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">Operating Standards</span>
              <h2 className="display mt-3 text-3xl font-semibold text-theme-primary sm:text-4xl">
                Why Discerning Clients Choose Berkeley Square Capital.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-theme-secondary sm:text-base">
                From our corporate base at Berkeley Square House, Mayfair, we combine the discretion
                of a private family office with the commercial agility and network of a tier-1 property
                and debt structuring firm.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-legacy-red mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-theme-primary">Direct Director Access</p>
                    <p className="text-xs text-theme-secondary">Clients interface directly with named directors on every transaction.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-legacy-red mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-theme-primary">Strict Confidentiality</p>
                    <p className="text-xs text-theme-secondary">Bespoke off-market acquisitions and discreet private treaty disposals.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-legacy-red mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-theme-primary">Cross-Border Capital Networks</p>
                    <p className="text-xs text-theme-secondary">Direct syndicate links into the Middle East, Asia, Europe, and North America.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-theme-border bg-theme-surface p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-legacy-red">
                  Mayfair Headquarters
                </p>
                <h3 className="display mt-2 text-2xl font-semibold text-theme-primary">
                  Berkeley Square House, Mayfair
                </h3>
                <p className="mt-3 text-sm text-theme-secondary">
                  {company.tradingAddress}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-theme-border pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-theme-primary">Main Switchboard</p>
                    <p className="mt-1 text-sm font-semibold text-legacy-red">
                      <a href={`tel:${company.phone}`} className="hover:underline">
                        {company.phoneDisplay}
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-theme-primary">Corporate Inquiries</p>
                    <p className="mt-1 text-sm font-semibold text-legacy-red">
                      <a href={`mailto:${company.email}`} className="hover:underline">
                        {company.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/appointment?service=Property" className="justify-center">
                  Book Mayfair Appointment <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <a
                  href={company.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-theme-border bg-theme-page px-5 py-2.5 text-xs font-semibold text-theme-primary transition-colors hover:border-theme-primary"
                >
                  <MapPin className="h-3.5 w-3.5 text-legacy-red" />
                  Locate on Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. CLOSING CONSULTATION BANNER
        ========================================================= */}
        <section className="mt-20 flex flex-col gap-8 border-t border-theme-border pt-12 lg:mt-28 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Initiate Advisory</span>
            <h2 className="display mt-2 text-3xl font-semibold text-theme-primary sm:text-4xl">
              Partner with Berkeley Square Capital.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-theme-secondary sm:text-base">
              Whether you are an international investor seeking 6%–8% net yields, a landlord requiring
              rigorous lettings governance, or a founder structuring major debt, our executive directors
              are available for a confidential consultation.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/appointment" className="justify-center">
              Schedule Consultation <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-theme-border bg-theme-surface px-6 py-3 text-sm font-semibold text-theme-primary transition-colors hover:border-theme-primary"
            >
              Contact Directory
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
