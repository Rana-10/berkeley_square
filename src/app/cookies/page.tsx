import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cookie } from "lucide-react";
import { company } from "@/data/company";
import { CookiePreferencesManager } from "@/components/cookies/CookiePreferencesManager";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy and browser preference controls for Berkeley Square Capital."
};

const cookieCategories = [
  {
    name: "Essential & Security Cookies",
    required: true,
    description:
      "Strictly necessary for the website to function properly, maintain secure SSL/TLS sessions, remember your cookie choices, and safeguard against cross-site scripting (CSRF). These cannot be disabled.",
    examples: ["bsc_session", "bsc_csrf_token", "bsc_cookie_consent_v1"]
  },
  {
    name: "Performance & Telemetry Cookies",
    required: false,
    description:
      "Allow us to measure visitor counts and traffic patterns across our advisory platforms to continually improve server speed and page navigation.",
    examples: ["_ga", "_gid", "bsc_perf_metrics"]
  },
  {
    name: "Functional & Preference Cookies",
    required: false,
    description:
      "Enable enhanced functionality such as remembering your user interface preferences.",
    examples: ["bsc_calc_state", "bsc_theme_pref"]
  }
];

export default function CookiesPage() {
  return (
    <main className="office-policy pt-32 pb-24 min-h-screen bg-[#0E0E12] [html.light_&]:bg-[#F7F5F2] text-slate-200 [html.light_&]:text-[#222222]">
      <div className="container max-w-4xl px-4 sm:px-6">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-400 hover:text-white [html.light_&]:text-[#666460] [html.light_&]:hover:text-[#181818] transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Homepage
        </Link>

        {/* Header */}
        <div className="border-b border-white/10 [html.light_&]:border-[#E4DFD4] pb-8">
          <div className="office-dateline mb-4">
            <Cookie size={14} className="text-legacy-red" /> UK PECR &amp; GDPR Compliant
          </div>
          <h1 className="display text-3xl sm:text-4xl md:text-5xl text-white [html.light_&]:text-[#181818] font-bold leading-tight tracking-tight">
            Cookie Policy
          </h1>
          <p className="mt-4 text-sm font-mono text-slate-400 [html.light_&]:text-[#666460]">
            Last Updated: August 2026 · Official Notice for{" "}
            <span className="text-white [html.light_&]:text-[#181818] font-bold">{company.legalName}</span>
          </p>
        </div>

        {/* Interactive Manager */}
        <div className="mt-10">
          <CookiePreferencesManager />
        </div>

        {/* Overview & Content */}
        <div className="mt-12 space-y-10 text-slate-300 [html.light_&]:text-[#3D3A36] text-sm leading-relaxed font-sans">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white [html.light_&]:text-[#181818] uppercase tracking-wider font-mono">
              About This Cookie Policy
            </h2>
            <p>
              When you visit the Berkeley Square Capital platform, we use cookies and related web tracking technologies to ensure secure operational functionality and understand how visitors use the site.
            </p>
            <p>
              Cookies are small, encrypted text files deposited on your browser or device. They allow our systems to recognize returning users, preserve security tokens across multi-step forms, and guarantee seamless cross-device performance. You can manage or revoke cookie consent at any time using the interactive controls above or via your browser settings.
            </p>
          </section>

          {/* Categories Grid */}
          <section className="space-y-5 pt-4">
            <h2 className="text-xl font-bold text-white [html.light_&]:text-[#181818] uppercase tracking-wider font-mono">
              Types of Cookies We Use
            </h2>
            <div className="divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
              {cookieCategories.map((category) => (
                <div key={category.name} className="py-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-bold text-base text-white [html.light_&]:text-[#181818] flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-px w-3 bg-legacy-red shrink-0" />
                      {category.name}
                    </h3>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                        category.required ? "text-legacy-red" : "text-[#4A4844]"
                      }`}
                    >
                      {category.required ? "Strictly Necessary" : "Optional"}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 [html.light_&]:text-[#4A4844]">
                    {category.description}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-[#666460]">
                    <span>Typical cookies: </span>
                    <code className="font-semibold text-legacy-red">{category.examples.join(", ")}</code>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* How to Manage */}
          <section className="space-y-4 pt-4">
            <h2 className="text-xl font-bold text-white [html.light_&]:text-[#181818] uppercase tracking-wider font-mono">
              How to Control &amp; Delete Cookies
            </h2>
            <p>
              Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer. Please note that disabling essential cookies may impact the operation of our secure enquiry forms.
            </p>
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 pt-2">
              <div className="border-t border-[#E4DFD4] py-3 text-xs font-mono">
                <span className="font-bold text-white [html.light_&]:text-[#181818] block mb-1">Google Chrome</span>
                <span className="text-slate-400 [html.light_&]:text-[#666460]">Settings &rarr; Privacy and security &rarr; Third-party cookies</span>
              </div>
              <div className="border-t border-[#E4DFD4] py-3 text-xs font-mono">
                <span className="font-bold text-white [html.light_&]:text-[#181818] block mb-1">Apple Safari</span>
                <span className="text-slate-400 [html.light_&]:text-[#666460]">Preferences &rarr; Privacy &rarr; Manage Website Data</span>
              </div>
              <div className="border-t border-[#E4DFD4] py-3 text-xs font-mono">
                <span className="font-bold text-white [html.light_&]:text-[#181818] block mb-1">Mozilla Firefox</span>
                <span className="text-slate-400 [html.light_&]:text-[#666460]">Settings &rarr; Privacy &amp; Security &rarr; Enhanced Tracking</span>
              </div>
              <div className="border-t border-[#E4DFD4] py-3 text-xs font-mono">
                <span className="font-bold text-white [html.light_&]:text-[#181818] block mb-1">Microsoft Edge</span>
                <span className="text-slate-400 [html.light_&]:text-[#666460]">Settings &rarr; Cookies and site permissions</span>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="border-t-2 border-button pt-6 font-mono text-xs space-y-3 mt-10">
            <p className="text-white [html.light_&]:text-[#181818] font-bold uppercase text-sm">
              Questions Regarding Cookie Management &amp; Privacy?
            </p>
            <p className="text-slate-300 [html.light_&]:text-[#4A4844] leading-relaxed">
              Our Mayfair compliance desk is available to assist with data subject inquiries and telemetry policies. Contact us at{" "}
              <a href={`mailto:${company.email}`} className="text-legacy-red font-semibold hover:underline">
                {company.email}
              </a>{" "}
              or telephone{" "}
              <a href={`tel:${company.phone}`} className="text-legacy-red font-semibold hover:underline">
                {company.phoneDisplay}
              </a>.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-[11px] text-slate-400 [html.light_&]:text-[#666460]">
              <Link href="/privacy" className="inline-block py-3 hover:text-white [html.light_&]:hover:text-black underline">
                Read Privacy Notice &rarr;
              </Link>
              <Link href="/contact" className="inline-block py-3 hover:text-white [html.light_&]:hover:text-black underline">
                Contact Advisory Desk &rarr;
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
