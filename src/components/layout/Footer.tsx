"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BSQLogo } from "@/components/ui/BSQLogo";
import { company, divisions } from "@/data/company";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Property Listings", href: "/property/listings" },
  { label: "Loan Application", href: "/loan-application" },
  { label: "Book Appointment", href: "/appointment" },
  { label: "Contact", href: "/contact" }
];

const headingClass = "text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e50915]";
const linkClass = "transition-colors hover:text-white";

export function Footer() {
  function openCookieSettings() {
    window.dispatchEvent(new CustomEvent("bsc_open_cookie_preferences"));
  }

  return (
    <footer className="site-footer border-t border-white/15 bg-[var(--office-ink)] pb-24 pt-14 text-sm text-white/70 sm:pt-16 lg:pb-10">
      <div className="container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Company */}
          <div className="sm:col-span-2 lg:col-span-3">
            <Link href="/" aria-label={`${company.name} home`} className="inline-flex">
              <BSQLogo size="md" />
            </Link>
            <p className="display mt-5 max-w-[30ch] text-lg leading-snug text-white">{company.slogan}</p>
            <p className="mt-3 text-xs text-white/55">Established 2015 · {company.legalName}</p>
          </div>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-2">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-4 space-y-2.5">
              {divisions.map((division) => (
                <li key={division.href}>
                  <Link href={division.href} className={linkClass}>{division.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className={headingClass}>Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h2 className={headingClass}>Contact</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`tel:${company.phone}`} className={linkClass}>{company.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className={linkClass}>{company.email}</a>
              </li>
              <li>
                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp</a>
              </li>
            </ul>
          </div>

          {/* Offices */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Offices</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-xs text-white/50">Trading office (HQ)</dt>
                <dd className="mt-1 leading-relaxed">
                  <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {company.tradingAddress}
                  </a>
                </dd>
                <dd className="mt-1">
                  <a
                    href={company.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#e50915] transition-colors hover:text-white"
                  >
                    View on map <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Registered office</dt>
                <dd className="mt-1 leading-relaxed">{company.registeredAddress}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Registrations */}
        <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <p className={headingClass}>Registered with</p>
            <span className="inline-flex h-11 items-center bg-white p-1">
              <Image src="/branding/ico-logo.jpg" alt="Information Commissioner's Office" width={36} height={36} className="h-9 w-9" />
            </span>
            <span className="inline-flex h-11 items-center bg-white px-2">
              <Image src="/branding/prs-logo.jpg" alt="Property Redress Scheme" width={120} height={34} className="h-8 w-auto" />
            </span>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/55 sm:text-right">
            Real estate acquisition, bridging finance, investment advisory and property management across the UK, Middle East, Europe and South Asia.
          </p>
        </div>

        {/* Legal */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className={linkClass}>Privacy Notice</Link></li>
            <li><Link href="/cookies" className={linkClass}>Cookie Policy</Link></li>
            <li>
              <button type="button" onClick={openCookieSettings} className={linkClass}>Cookie settings</button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
