import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ServiceEntry = {
  /** Anchor the main menu links to, e.g. "capital-raising" */
  id: string;
  title: string;
  text: string;
  use: string;
};

export type ServiceStep = { title: string; text: string };

type ServiceLandingProps = {
  eyebrow: string;
  title: string;
  intro: string;
  servicesHeading: string;
  services: ServiceEntry[];
  steps: ServiceStep[];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  /** Appointment link with this service pre-selected */
  enquiryHref: string;
};

/** Photo header shared by the service pages. */
export function ServiceHero({
  eyebrow,
  title,
  intro,
  enquiryHref,
  enquiryLabel = "Book a conversation"
}: {
  eyebrow: string;
  title: string;
  intro: string;
  enquiryHref: string;
  enquiryLabel?: string;
}) {
  return (
    <header className="photo-hero">
      <Image src="/images/editorial/mayfair.webp" alt="" fill sizes="100vw" priority className="photo-hero-image" />
      <div className="container py-14 sm:py-20">
        <p className="eyebrow !text-[#e4b8c2]">{eyebrow}</p>
        <h1 className="display mt-4 max-w-[20ch] text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-white/85 sm:text-lg">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={enquiryHref}
            className="focus-ring inline-flex min-h-11 items-center gap-2 bg-white px-5 text-sm font-semibold text-[var(--office-ink)] transition-colors hover:bg-stone-100"
          >
            {enquiryLabel} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href="#services"
            className="focus-ring inline-flex min-h-11 items-center border border-white/60 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            View services
          </a>
        </div>
      </div>
    </header>
  );
}

/** "How we work" steps band. */
export function ServiceProcess({ steps, eyebrow }: { steps: ServiceStep[]; eyebrow?: string }) {
  return (
    <section aria-labelledby="process-title" className="border-y border-theme-border bg-theme-surface">
      <div className="container py-14 sm:py-20">
        {eyebrow && <p className="eyebrow mb-3 !text-button">{eyebrow}</p>}
        <h2 id="process-title" className="display text-3xl leading-tight text-theme-primary sm:text-4xl">How we work</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-button pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-button">Step {index + 1}</span>
              <h3 className="mt-1.5 text-lg font-semibold text-theme-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-theme-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Closing oxblood band with the enquiry link. */
export function ServiceCta({ title, text, label, enquiryHref }: { title: string; text: string; label: string; enquiryHref: string }) {
  return (
    <section aria-labelledby="service-cta-title" className="border-t-4 border-button bg-[#4a1520] text-white">
      <div className="container flex flex-col gap-6 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="service-cta-title" className="display text-3xl leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-white/80">{text}</p>
        </div>
        <Link
          href={enquiryHref}
          className="focus-ring inline-flex min-h-11 shrink-0 items-center gap-2 self-start bg-white px-5 text-sm font-semibold text-[#4a1520] transition-colors hover:bg-stone-100 lg:self-auto"
        >
          {label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

/** Service page in the style of the Trade Finance page: dark hero, numbered services, process, closing band. */
export function ServiceLanding({ eyebrow, title, intro, servicesHeading, services, steps, ctaTitle, ctaText, ctaLabel, enquiryHref }: ServiceLandingProps) {
  return (
    <main className="bg-theme-page pt-[var(--office-header-height)] lining-nums">
      <ServiceHero eyebrow={eyebrow} title={title} intro={intro} enquiryHref={enquiryHref} />

      <section id="services" aria-labelledby="services-title" className="container scroll-mt-[calc(var(--office-header-height)+1rem)] py-14 sm:py-20">
        <p className="eyebrow !text-button">Our services</p>
        <h2 id="services-title" className="display mt-3 text-3xl leading-tight text-theme-primary sm:text-4xl">{servicesHeading}</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {services.map((service, index) => (
            <li
              key={service.id}
              id={service.id}
              className="flex scroll-mt-[calc(var(--office-header-height)+1.5rem)] flex-col border-t border-theme-primary pt-5"
            >
              <span className="font-mono text-xs font-semibold text-button">0{index + 1}</span>
              <h3 className="display mt-3 text-xl leading-snug text-theme-primary sm:text-2xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-theme-secondary">{service.text}</p>
              <p className="mt-4 text-sm leading-relaxed text-theme-primary">
                <strong className="font-semibold">Typical use:</strong> {service.use}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <ServiceProcess steps={steps} />
      <ServiceCta title={ctaTitle} text={ctaText} label={ctaLabel} enquiryHref={enquiryHref} />
    </main>
  );
}
