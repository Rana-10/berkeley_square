import { PropertyJourneyNav } from "@/components/property/PropertyJourneyNav";
import { PropertyListingsHub } from "@/components/property/PropertyListingsHub";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingSection, DashList, TextLink, editorialMainClass, editorialSectionClass } from "@/components/ui/Editorial";
import { Phone } from "lucide-react";
import { company } from "@/data/company";
import { getPropertyJourney, type PropertyJourneySlug } from "@/data/property-journeys";

// Light outline style for the second button, matching the header's Appointment button
const secondaryButtonClass =
  "justify-center !border-[#D8D2C8] !bg-none !bg-[#ECE7DE] !text-[#181818] shadow-none hover:!bg-[#E4DFD4]";

/** Shared layout for /property/selling, /buying, /letting, /renting and /mortgages. */
export function PropertyJourneyPage({ slug }: { slug: PropertyJourneySlug }) {
  const journey = getPropertyJourney(slug);

  return (
    <main className={editorialMainClass}>
      <div className="container pb-24">
        <PropertyJourneyNav className="mb-12 lg:mb-16" />

        <header className="max-w-4xl">
          <p className="eyebrow mb-5">{journey.eyebrow}</p>
          <h1 className="display text-4xl leading-[1.1] text-theme-primary sm:text-5xl lg:text-6xl">{journey.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-theme-secondary sm:text-lg">{journey.description}</p>
        </header>

        {journey.kind === "service" && journey.contactHighlight ? (
          <section
            aria-labelledby={`${slug}-contact`}
            className="mt-10 grid gap-6 border-y-2 border-button py-8 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:py-10"
          >
            <div className="lg:col-span-7">
              <p className="eyebrow mb-3">Get in touch</p>
              <h2 id={`${slug}-contact`} className="display text-2xl leading-tight text-theme-primary sm:text-3xl">
                {journey.contactHighlight.title}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-theme-secondary">{journey.contactHighlight.text}</p>
            </div>
            <div className="grid gap-3 sm:flex sm:flex-wrap lg:col-span-5 lg:justify-end">
              <ButtonLink href={journey.primaryAction.href} className="min-h-[44px] w-full justify-center sm:w-auto">
                {journey.primaryAction.label}
              </ButtonLink>
              <ButtonLink href={journey.secondaryAction.href} variant="secondary" className={`min-h-[44px] w-full sm:w-auto ${secondaryButtonClass}`}>
                {journey.secondaryAction.label}
              </ButtonLink>
              <a
                href={`tel:${company.phone}`}
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-theme-primary hover:text-button sm:basis-full lg:justify-end"
              >
                <Phone size={15} className="text-button" />
                Or call {company.phoneDisplay}
              </a>
            </div>
          </section>
        ) : null}

        {journey.kind === "listings" ? (
          <>
            <div className={editorialSectionClass}>
              <PropertyListingsHub
                statuses={journey.statuses}
                hideIntro
                emptyTitle={journey.emptyTitle}
                emptyText={journey.emptyText}
              />
            </div>
            <ClosingSection title={journey.closing.title} description={journey.closing.description}>
              <ButtonLink href="/appointment?service=Property" className="justify-center">
                Share your brief
              </ButtonLink>
              <TextLink href="/contact">Contact the team</TextLink>
            </ClosingSection>
          </>
        ) : (
          <>
            {slug === "letting" && (
              <div className={editorialSectionClass}>
                <div className="mb-8">
                  <p className="eyebrow mb-2">Available to Let & Manage</p>
                  <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl">
                    Current Letting Portfolio
                  </h2>
                  <p className="mt-3 max-w-2xl text-base text-theme-secondary">
                    Browse prime residential and commercial properties available for letting or under our private tenancy management desk.
                  </p>
                </div>
                <PropertyListingsHub
                  categoryFilter="letting"
                  hideIntro
                  emptyTitle="New letting opportunities coming soon"
                  emptyText="Please contact our Mayfair desk for off-market letting opportunities."
                />
              </div>
            )}

            {slug === "mortgages" && (
              <div className={editorialSectionClass}>
                <div className="mb-8">
                  <p className="eyebrow mb-2">Finance & Capital</p>
                  <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl">
                    Mortgage-Eligible Property Opportunities
                  </h2>
                  <p className="mt-3 max-w-2xl text-base text-theme-secondary">
                    Browse prime properties pre-vetted for structured borrowing, bridging debt, and acquisition mortgages.
                  </p>
                </div>
                <PropertyListingsHub
                  categoryFilter="mortgages"
                  hideIntro
                  emptyTitle="Mortgage-eligible opportunities coming soon"
                  emptyText="Speak to our finance team to review tailored lending facilities for your next acquisition."
                />
              </div>
            )}

            <section className={editorialSectionClass} aria-labelledby={`${slug}-steps`}>
              <h2 id={`${slug}-steps`} className="display text-3xl leading-tight text-theme-primary sm:text-4xl">
                How it works
              </h2>
              <ol className="mt-10 grid gap-x-8 border-t border-theme-primary sm:grid-cols-2 lg:grid-cols-4">
                {journey.steps.map((step, index) => (
                  <li key={step.title} className="border-b border-theme-border py-6 lg:border-b-0 lg:py-8">
                    <span className="font-mono text-xs font-semibold text-legacy-red">0{index + 1}</span>
                    <h3 className="mt-3 text-lg font-semibold text-theme-primary">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-theme-secondary">{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className={`${editorialSectionClass} grid gap-8 lg:grid-cols-12 lg:gap-x-8`}>
              <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl lg:col-span-5">What&apos;s included</h2>
              <div className="lg:col-span-6 lg:col-start-7">
                <DashList items={journey.includes} />
              </div>
            </section>

            <ClosingSection title="Speak to our team" description="Tell us about your property and what you would like to achieve, and we will be in touch.">
              <ButtonLink href={journey.primaryAction.href} className="justify-center">
                {journey.primaryAction.label}
              </ButtonLink>
              <TextLink href={journey.secondaryAction.href}>{journey.secondaryAction.label}</TextLink>
            </ClosingSection>
          </>
        )}
      </div>
    </main>
  );
}
