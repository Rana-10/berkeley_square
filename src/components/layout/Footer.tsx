"use client";

import Image from "next/image";
import Link from "next/link";
import { Source_Sans_3 } from "next/font/google";
import { ArrowUpRight, Building2, Cookie, Linkedin, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BSQLogo } from "@/components/ui/BSQLogo";
import { company } from "@/data/company";
import { PROPERTY_SITE_URL } from "@/lib/site-links";

// An item without an href is not built yet, so it shows as "Coming soon" instead of a link
// Footer typeface: a clean sans-serif in the style of UK financial sites
const footerFont = Source_Sans_3({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const quickLinks: { label: string; href?: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Advisory", href: `${PROPERTY_SITE_URL}/loans` },
  { label: "Asset Management", href: `${PROPERTY_SITE_URL}/construction` },
  { label: "Trade Finance", href: "/trade-finance" },
  { label: "Contact", href: "/contact" }
];

const legalLinks = [
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" }
];

export function Footer() {
  function handleOpenCookieSettings(e: React.MouseEvent) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("bsc_open_cookie_preferences"));
    }
  }

  return (
    <footer className={`${footerFont.className} site-footer relative overflow-hidden border-t border-white/20 bg-[var(--office-ink)] pt-20 pb-24 lg:pb-12 text-stone-200`} suppressHydrationWarning>
      <div className="container grid gap-12 lg:grid-cols-[1.4fr_1fr] relative z-10">
        {/* Brand, Tagline & London Addresses */}
        <div>
          <Link href="/" className="inline-flex items-center">
            <BSQLogo size="lg" />
          </Link>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-200">
            {company.slogan}
          </p>

          {/* Established Date & Legal Name */}
          <div className="mt-5 text-xs text-stone-300">
            <span className="text-[#f1bfca] font-bold">Est. 2015</span> · {company.legalName}
          </div>

          {/* Direct Contact */}
          <ul className="mt-5 space-y-1 lg:space-y-2 text-xs">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-[#f1bfca] shrink-0" />
              <a href={`tel:${company.phone}`} className="inline-block py-2 lg:py-0 hover:text-white transition-colors text-stone-200 font-bold">
                {company.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={14} className="text-[#f1bfca] shrink-0" />
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 lg:py-0 hover:text-white transition-colors text-stone-200 font-bold"
              >
                WhatsApp: {company.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-[#f1bfca] shrink-0" />
              <a href={`mailto:${company.email}`} className="inline-block py-2 lg:py-0 hover:text-white transition-colors text-stone-200 font-bold">
                {company.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Linkedin size={14} className="text-[#f1bfca] shrink-0" aria-hidden="true" />
              <a
                href={company.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 lg:py-0 hover:text-white transition-colors text-stone-200 font-bold"
              >
                LinkedIn
              </a>
            </li>
          </ul>

          {/* Trading & Registered Addresses */}
          <div className="mt-6 space-y-3 text-xs text-stone-300">
            <div className="flex items-start gap-2.5 text-stone-200">
              <MapPin size={15} className="text-[#f1bfca] shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-bold block">Trading Office (HQ):</span>
                <a
                  href={company.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline transition-colors block py-2 lg:py-0 text-stone-200"
                >
                  {company.tradingAddress}
                </a>
                <a
                  href={company.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 py-3 lg:py-0 text-[11px] font-bold text-[#f1bfca] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-stone-300">
              <Building2 size={15} className="text-[#f1bfca] shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-semibold block">Registered Office:</span>
                <span>{company.registeredAddress}</span>
              </div>
            </div>

            {/* Registrations and memberships */}
            <div className="pt-4 border-t border-white/20">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-white">Registered with</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-16 items-center bg-white p-1">
                  <Image
                    src="/branding/ico-logo.jpg"
                    alt="Information Commissioner's Office"
                    width={56}
                    height={56}
                    className="h-14 w-14"
                  />
                </span>
                <span className="inline-flex h-16 items-center bg-white px-3">
                  <Image
                    src="/branding/prs-logo.jpg"
                    alt="Property Redress Scheme"
                    width={170}
                    height={48}
                    className="h-12 w-auto"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Navigation & Legal Links */}
        <div>
          <p className="eyebrow mb-4 !text-[#f1bfca]">Navigation</p>
          <div className="grid grid-cols-1 gap-0 lg:gap-2 text-sm">
            {quickLinks.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="py-3 lg:py-0 text-stone-200 transition-colors hover:text-white text-xs font-medium"
                >
                  {link.label}
                </Link>
              ) : (
                <span key={link.label} className="flex items-center gap-2 py-3 lg:py-0 text-xs font-medium text-stone-400">
                  {link.label}
                  <span className="text-[10px] uppercase tracking-wider text-stone-400">Coming soon</span>
                </span>
              )
            )}
          </div>

          <p className="eyebrow mt-6 mb-3 !text-[#f1bfca]">Governance & Compliance</p>
          <div className="flex flex-col gap-0 lg:gap-2 text-xs">
            {legalLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="py-3 lg:py-0 text-stone-200 transition-colors hover:text-white text-xs font-medium flex items-center gap-1.5"
              >
                <ShieldCheck size={12} className="text-[#f1bfca] shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
            <button
              type="button"
              onClick={handleOpenCookieSettings}
              className="py-3 lg:py-0 text-left text-stone-200 transition-colors hover:text-white text-xs font-medium flex items-center gap-1.5"
            >
              <Cookie size={12} className="text-[#f1bfca] shrink-0" />
              <span>Cookie Settings & Preferences</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer Legal & Regulatory Footnote */}
      <div className="container mt-16 border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-300">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <p>© 2026 {company.legalName}. All rights reserved.</p>
          <span className="hidden sm:inline text-stone-400">|</span>
          <div className="flex items-center gap-3 text-[11px]">
            <Link href="/privacy" className="py-3 md:py-0 hover:text-white transition-colors">Privacy Notice</Link>
            <span>·</span>
            <Link href="/cookies" className="py-3 md:py-0 hover:text-white transition-colors">Cookie Policy</Link>
            <span>·</span>
            <button type="button" onClick={handleOpenCookieSettings} className="py-3 md:py-0 hover:text-white transition-colors">Cookies</button>
          </div>
        </div>

        <p className="max-w-xl text-[11px] leading-relaxed text-stone-300 text-center md:text-right">
          Berkeley Square Capital serves private clients, investors and institutions across the UK, Middle East, Europe and South Asia.
        </p>
      </div>
    </footer>
  );
}
