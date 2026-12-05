import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { targetClients } from "@/data/company";

export function TargetClientsSection() {
  return (
    <section className="border-b border-theme-border bg-theme-page-alt py-8 sm:py-12" aria-labelledby="client-profiles-title">
      <div className="container">
        <div className="grid items-start gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div>
            <header className="max-w-xl">
              <p className="eyebrow text-button">Who We Serve</p>
              <h2 id="client-profiles-title" className="display mt-2 max-w-[26ch] text-3xl leading-tight sm:text-4xl">
                Clear thinking for every kind of property ambition.
              </h2>
              <p className="mt-2 text-base leading-relaxed text-theme-secondary">
                We work with private clients, investors and businesses to structure finance and source property around the opportunity in front of them.
              </p>
            </header>

            <figure className="mt-4">
              <div className="relative aspect-[2.5] overflow-hidden bg-theme-subtle lg:aspect-[1.85]">
                <Image
                  src="/images/editorial/private-office.webp"
                  alt="Illustrative Georgian stone entrance with dark green doors"
                  fill
                  unoptimized
                  className="object-cover object-[50%_44%]"
                />
              </div>
              <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-theme-border py-2 text-sm text-theme-secondary">
                <span>Mayfair, London</span>
                <span>Private Capital Desk</span>
              </figcaption>
            </figure>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-theme-secondary">
              <span className="inline-flex items-center gap-2 font-semibold text-theme-primary">
                <ShieldCheck size={16} className="text-button" aria-hidden="true" /> Discreet &amp; Institutional
              </span>
              <span>Strict Confidentiality</span>
            </div>
          </div>

          <ul className="border-t-2 border-button">
            {targetClients.map(({ title, icon: Icon, badge, description }) => (
              <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-b border-theme-border py-3">
                <span className="grid size-8 place-items-center bg-theme-subtle text-button">
                  <Icon size={17} strokeWidth={1.65} aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="display text-xl leading-tight text-theme-primary">{title}</h3>
                    <span className="text-xs font-semibold text-button">{badge}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-theme-secondary">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-theme-border bg-theme-surface px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="eyebrow text-button">Bespoke Advisory Desk</p>
            <p className="mt-1 font-semibold text-theme-primary">Have a complex or cross-border property requirement?</p>
            <p className="text-sm text-theme-secondary">Direct access to our Mayfair private client partners.</p>
          </div>
          <ButtonLink href="/contact" className="px-4 py-2">
            Speak with an adviser <ArrowUpRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
