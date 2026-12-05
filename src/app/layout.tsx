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
    default: "Berkeley Square Capital | Mayfair, London",
    template: "%s | Berkeley Square Capital"
  },
  description: "Berkeley Square Capital is a London firm serving private clients, investors and institutions worldwide from Berkeley Square House, Mayfair.",
  openGraph: {
    title: "Berkeley Square Capital",
    description: "A London firm serving private clients, investors and institutions worldwide.",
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
