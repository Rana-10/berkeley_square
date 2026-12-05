import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { CookieConsentBanner } from "@/components/layout/CookieConsentBanner";
import { ThemeProvider } from "@/components/theme/ThemeContext";
import "./globals.css";
import "./office.css";

export const metadata: Metadata = {
  title: {
    default: "Berkeley Square Capital Property | Prime Property, Finance and Asset Management",
    template: "%s | Berkeley Square Capital"
  },
  description: "Prime UK and international property: buying, selling, letting and renting, with property finance and asset management from Berkeley Square Capital.",
  openGraph: {
    title: "Berkeley Square Capital",
    description: "Finance, property, and asset & portfolio management expertise under one premium brand.",
    type: "website"
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/branding/bsq-emblem-dark.png",
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className="light" data-theme="light" suppressHydrationWarning>
      <body className="font-sans antialiased selection:bg-legacy-red/40 selection:text-white" suppressHydrationWarning>
        <ThemeProvider>
          <Header />
          <CookieConsentBanner />
          {children}
          <SiteChrome />
        </ThemeProvider>
      </body>
    </html>
  );
}
