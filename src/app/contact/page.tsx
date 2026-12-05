import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Building2, CalendarCheck, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ClickToLoadMap } from "@/components/ui/ClickToLoadMap";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact London Office & Global Desks",
  description: "Connect with Berkeley Square Capital's Mayfair office and international desks."
};

const primaryChannels = [
  {
    title: "Contact Number",
    label: company.phoneDisplay,
    href: `tel:${company.phone}`,
    icon: Phone,
    note: "Mon – Fri: 09:30 – 18:30 GMT · Direct Partner Access"
  },
  {
    title: "Corporate Email",
    label: company.email,
    href: `mailto:${company.email}`,
    icon: Mail,
    note: "Send us your enquiry and the right person will reply"
  }
];

export default function ContactPage() {
  return (
    <main className="bg-theme-surface pt-[var(--office-header-height)]">
      <header className="photo-hero py-7 sm:py-10">
        <Image src="/images/editorial/mayfair.webp" alt="" fill sizes="100vw" priority className="photo-hero-image" />
        <div className="container flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-white/90">Est. 2015 · London HQ</p>
            <p className="eyebrow mt-1 !text-white/90">Connect with our Mayfair Desk</p>
            <h1 className="display mt-2 text-3xl leading-tight sm:text-5xl">Speak with Berkeley Square Capital.</h1>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-white/90">
              Whatever your enquiry, our senior team is ready to assist, from our Mayfair office or any of our international desks.
            </p>
          </div>
          <ButtonLink href="/appointment" variant="silver" className="border-white bg-white bg-none px-4 py-2 text-button shadow-none hover:bg-stone-100 hover:shadow-none">
            Book Appointment <CalendarCheck size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
      </header>

      <div className="border-b border-theme-border">
        <ul aria-label="Direct contact" className="container grid divide-y divide-theme-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {primaryChannels.map(({ title, label, href, icon: Icon, note }) => (
            <li key={title} className="min-w-0">
              <a href={href} className="focus-ring group flex h-full items-start gap-3 py-4 transition-colors hover:bg-theme-page-alt sm:px-4">
                <span className="grid size-9 shrink-0 place-items-center bg-theme-subtle text-button">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-button">{title}</p>
                  <p className="display mt-0.5 break-words text-xl leading-tight text-theme-primary group-hover:text-button sm:text-2xl">{label}</p>
                  <p className="mt-1 text-sm text-theme-secondary">{note}</p>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-button" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container grid items-start gap-5 py-6 md:grid-cols-[0.88fr_1.12fr] md:gap-8 sm:py-8">
        <div className="grid gap-4">
          <section className="border-t-2 border-button pt-3" aria-labelledby="trading-office">
            <p className="flex items-center gap-2 text-sm font-semibold text-button"><MapPin size={16} aria-hidden="true" /> Trading Office (HQ)</p>
            <h2 id="trading-office" className="display mt-1 text-2xl leading-tight">Berkeley Square House</h2>
            <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="focus-ring mt-1 block text-base leading-relaxed text-theme-secondary hover:underline">
              {company.tradingAddress}
            </a>
            <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-button hover:underline">
              Open in Google Maps <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </section>

          <section className="border-t border-theme-border pt-3" aria-labelledby="registered-office">
            <p className="flex items-center gap-2 text-sm font-semibold text-button"><Building2 size={16} aria-hidden="true" /> Registered Office</p>
            <h2 id="registered-office" className="mt-1 text-base font-semibold">{company.legalName}</h2>
            <p className="mt-1 text-base text-theme-secondary">{company.registeredAddress}</p>
            <p className="mt-1 text-sm text-theme-muted">Company No. {company.companyNumber}</p>
          </section>
        </div>

        <figure className="min-w-0 border border-theme-border">
          <div className="h-52 sm:h-64">
            <ClickToLoadMap
              title="Berkeley Square House Location Map"
              src={company.mapEmbed}
              className="block size-full border-0"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-theme-border px-3 py-2 sm:px-4">
            <div>
              <p className="text-sm font-semibold text-theme-primary">Berkeley Square House</p>
              <p className="text-sm text-theme-secondary">Berkeley Square, London W1J 6BD, UK</p>
            </div>
            <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-button hover:underline">
              View on Maps <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>

      <section className="border-t border-theme-border bg-theme-page-alt py-6 sm:py-8" aria-labelledby="international-desks-title">
        <div className="container">
          <h2 id="international-desks-title" className="display flex items-center gap-2 text-2xl sm:text-3xl">
            <Globe2 size={20} className="shrink-0 text-button" aria-hidden="true" /> International Desks
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 border-t-2 border-button sm:grid-cols-3 lg:grid-cols-5">
            {company.globalHubs.map(({ country, flags, city }) => (
              <li key={country} className="min-w-0 border-b border-theme-border py-3">
                <FlagImages flags={flags} />
                <p className="mt-1 text-sm font-semibold text-theme-primary">{country}</p>
                <p className="mt-0.5 text-sm text-theme-secondary">{city}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

function FlagImages({ flags }: { flags: string[] }) {
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {flags.map((flag) => (
        <img
          key={flag}
          src={`https://flagcdn.com/w40/${flag}.png`}
          srcSet={`https://flagcdn.com/w80/${flag}.png 2x`}
          alt=""
          className="h-4 w-6 border border-theme-border object-cover"
          loading="lazy"
        />
      ))}
    </div>
  );
}
