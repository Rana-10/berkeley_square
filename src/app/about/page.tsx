import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { editorialMainClass } from "@/components/ui/Editorial";

export const metadata: Metadata = {
  title: "About Us | Berkeley Square Capital",
  description:
    "Meet the leadership team at Berkeley Square Capital based at Berkeley Square House, Mayfair London W1J 6BD."
};

export default function AboutPage() {
  return (
    <main className={editorialMainClass}>
      <div className="container pb-28">
        {/* Page Header */}
        <header className="max-w-4xl border-b border-theme-border pb-12">
          <p className="eyebrow mb-4">Mayfair, London</p>
          <h1 className="display text-4xl leading-[1.1] text-theme-primary sm:text-5xl lg:text-6xl">
            About Us
          </h1>
          <p className="mt-5 text-base leading-relaxed text-theme-secondary sm:text-lg">
            Berkeley Square Capital is led by experienced professionals across finance, real estate, property development, investment, and capital advisory, operating from Berkeley Square House, Mayfair.
          </p>
        </header>

        {/* Leadership Profiles */}
        <div className="divide-y divide-theme-border">
          {/* 1. Sardar Shafquat Khan */}
          <article className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-theme-border bg-theme-subtle">
                <Image
                  src="/images/team/sardar-shafquat-khan.jpg"
                  alt="Sardar Shafquat Khan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-8">
              <h2 className="display text-3xl font-semibold text-theme-primary sm:text-4xl">
                Sardar Shafquat Khan
              </h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-legacy-red">
                CEO of Berkeley Square Capital
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-theme-secondary">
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
              </div>
            </div>
          </article>

          {/* 2. Vicky Tice */}
          <article className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-theme-border bg-theme-subtle">
                <Image
                  src="/images/team/vicky-tice.jpg"
                  alt="Vicky Tice"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-8">
              <h2 className="display text-3xl font-semibold text-theme-primary sm:text-4xl">
                Vicky Tice
              </h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-legacy-red">
                Head of Sales at Berkeley Square Capital (London) Ltd
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-theme-secondary">
                <p>
                  Vicky Tice is Head of Sales at Berkeley Square Capital (London) Ltd, leading the residential sales and investment acquisitions.
                </p>
                <p>
                  With extensive expertise across London&apos;s residential market, Vicky specializes in accurate property valuations, strategic sales marketing, and high-value negotiations to achieve best-in-market results for vendors and investors.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
                <a
                  href="mailto:Vicky@bsqcap.com"
                  className="inline-flex items-center gap-2 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                >
                  <Mail className="h-4 w-4 text-legacy-red" />
                  <span>Vicky@bsqcap.com</span>
                </a>
                <a
                  href="tel:+447908161752"
                  className="inline-flex items-center gap-2 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                >
                  <Phone className="h-4 w-4 text-legacy-red" />
                  <span>+44 7908 161 752</span>
                </a>
              </div>
            </div>
          </article>

          {/* 3. Pravin Shah */}
          <article className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-theme-border bg-theme-subtle">
                <Image
                  src="/images/team/pravin-shah.jpg"
                  alt="Pravin Shah"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-8">
              <h2 className="display text-3xl font-semibold text-theme-primary sm:text-4xl">
                Pravin Shah
              </h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-legacy-red">
                FCA Regulated Adviser
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-theme-secondary">
                <p>
                  Pravin is a FCA regulated Adviser with over 30 years + experience who helps entrepreneurs, shareholders, founders, raise capital and provide global JV opportunities for most businesses.
                </p>
                <p>
                  Pravin strategically advises &amp; positions large corporations on infrastructure and communications and has successfully partnered with a global Data Center EPC Contractor and facilitated the necessary support to commence the projects.
                </p>
                <p>
                  Pravin is particularly effective in bringing the right investor, talent or resources to a company or a deal to make a successful outcome.
                </p>
              </div>
            </div>
          </article>

          {/* 4. Harry */}
          <article className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-theme-border bg-theme-subtle">
                <Image
                  src="/images/team/harry.jpg"
                  alt="Harry"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-8">
              <h2 className="display text-3xl font-semibold text-theme-primary sm:text-4xl">
                Harry
              </h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-legacy-red">
                Lettings &amp; Sales Director
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-theme-secondary">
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
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
                <a
                  href="mailto:harry@bsqcap.com"
                  className="inline-flex items-center gap-2 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                >
                  <Mail className="h-4 w-4 text-legacy-red" />
                  <span>harry@bsqcap.com</span>
                </a>
                <a
                  href="tel:+447445866122"
                  className="inline-flex items-center gap-2 font-medium text-theme-primary transition-colors hover:text-legacy-red"
                >
                  <Phone className="h-4 w-4 text-legacy-red" />
                  <span>+44 7445866122</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
