"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Mail, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { BSQLogo } from "@/components/ui/BSQLogo";
import { useTheme } from "@/components/theme/ThemeContext";
import { cn } from "@/lib/utils";
import { DesktopNavMenu, MobileNavMenu } from "@/components/layout/NavMenus";
import { buildNavItems } from "@/data/navigation";
import { MAIN_SITE_URL } from "@/lib/site-links";

function isNavActive(pathname: string, href: string) {
  return pathname === href;
}

// Same menu as the main site; Financial Services, Asset Management and Trade Finance link to it
const navItems = buildNavItems({ main: MAIN_SITE_URL, property: "" });

export function Header() {
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { theme } = useTheme();

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // The Escape key closes the menu (tablets and phones with keyboards)
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 1140px)");
    const closeOnDesktop = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", closeOnDesktop);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggle.current?.focus();
      }
      if (event.key !== "Tab") return;
      const links = drawer.current?.querySelectorAll<HTMLElement>("a[href], button");
      const last = links?.[links.length - 1];
      if (event.shiftKey && document.activeElement === menuToggle.current && last) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        menuToggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isLight = theme === "light";

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className="office-header" suppressHydrationWarning>
        <nav aria-label="Main navigation" className="container office-nav">
          {/* Brand Logo with BSQ Emblem */}
          <Link
            href="/"
            aria-label="Berkeley Square Capital home"
            className="focus-ring flex min-w-0 items-center gap-1.5 sm:gap-2"
            onClick={() => setOpen(false)}
            suppressHydrationWarning
          >
            <BSQLogo size="sm" priority />
            <span aria-hidden="true" className="text-sm font-semibold leading-tight text-button sm:text-base">
              Berkeley Square Capital
            </span>
          </Link>

          {/* Desktop Navigation with Animated Active Pill */}
          <div
            className="office-links hidden min-[1140px]:flex items-center"
            suppressHydrationWarning
          >
            {navItems.map((item) => {
              if (item.menu) {
                return <DesktopNavMenu key={item.label} menu={item.menu} isLight={isLight} pathname={pathname} />;
              }
              const isActive = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  suppressHydrationWarning
                  className={cn(
                    "focus-ring relative px-2.5 xl:px-3 py-1 text-xs xl:text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap",
                    isActive
                      ? isLight ? "text-[#181818]" : "text-white"
                      : isLight ? "text-[#232220] hover:text-black" : "text-white/70 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="office-current"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Action CTA Buttons */}
          <div className="hidden items-center gap-2 shrink-0 min-[1140px]:flex" suppressHydrationWarning>
            <ButtonLink
              href="/appointment"
              variant="secondary"
              className={cn(
                "min-h-7.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap",
                isLight
                  ? "!border-[#D8D2C8] !bg-none !bg-[#ECE7DE] !text-[#181818] shadow-[0_4px_12px_rgba(24,24,24,0.08)] hover:!bg-[#E4DFD4]"
                  : ""
              )}
            >
              APPOINTMENT <CalendarCheck size={11} />
            </ButtonLink>
            <ButtonLink
              href="/loan-application"
              className="min-h-7.5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap"
            >
              GET FUNDED <ArrowUpRight size={11} />
            </ButtonLink>
          </div>

          {/* Mobile Menu Toggle Button in Nav Bar */}
          <div className="flex items-center gap-2 min-[1140px]:hidden">
            <button
              suppressHydrationWarning
              className={cn(
                "focus-ring inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border transition-all duration-200 active:scale-95",
                isLight
                  ? "bg-white text-[#181818] border-[#E4DFD4] shadow-sm hover:bg-[#FAF8F5]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              )}
              onClick={() => setOpen((value) => !value)}
              ref={menuToggle}
              aria-controls={open ? "office-menu" : undefined}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? (
                <X size={20} className={isLight ? "text-[#181818]" : "text-white"} />
              ) : (
                <Menu size={20} className={isLight ? "text-[#181818]" : "text-white"} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer / Overlay with Animated Backdrop */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className={cn(
                "fixed inset-0 z-40 backdrop-blur-sm min-[1140px]:hidden",
                isLight ? "bg-black/35" : "bg-black/65"
              )}
              aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <motion.div ref={drawer} id="office-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={cn(
                "fixed inset-x-3 top-[68px] z-50 max-w-md ml-auto rounded-md p-4 sm:p-5 shadow-2xl backdrop-blur-2xl min-[1140px]:hidden overflow-y-auto overscroll-contain max-h-[calc(100vh-110px)] supports-[height:100dvh]:max-h-[calc(100dvh-110px)] border",
                isLight
                  ? "bg-[#FAF8F5] border-[#E4DFD4] shadow-[0_20px_50px_rgba(24,24,24,0.12)] text-[#181818]"
                  : "bg-black/95 border-white/20 text-white"
              )}
            >
              <div className="grid gap-1">
                {navItems.map((item) => {
                  if (item.menu) {
                    return <MobileNavMenu key={item.label} menu={item.menu} isLight={isLight} onNavigate={() => setOpen(false)} />;
                  }
                  const isActive = isNavActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "focus-ring flex min-h-[44px] items-center justify-between px-3.5 py-2.5 text-sm font-semibold tracking-wide transition-colors",
                        isLight
                          ? isActive
                            ? "bg-legacy-red/10 text-[#181818]"
                            : "text-[#232220] hover:bg-[#ECE7DE]/60 hover:text-black"
                          : isActive
                            ? "bg-legacy-red/20 text-white"
                            : "text-white/80 hover:bg-white/5"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      <span>{item.label}</span>
                      {isActive && <span aria-hidden="true" className="h-px w-5 bg-button" />}
                    </Link>
                  );
                })}

                <div className={cn("mt-2.5 grid gap-2 border-t pt-3", isLight ? "border-[#E4DFD4]" : "border-white/10")}>
                  <ButtonLink
                    href="/appointment"
                    variant="secondary"
                    className={cn(
                      "min-h-[44px] w-full justify-center text-[11px] font-bold uppercase",
                      isLight
                        ? "!border-[#D8D2C8] !bg-none !bg-[#ECE7DE] !text-[#181818] shadow-[0_4px_12px_rgba(24,24,24,0.08)] hover:!bg-[#E4DFD4]"
                        : ""
                    )}
                    onClick={() => setOpen(false)}
                  >
                    Book Appointment <CalendarCheck size={13} />
                  </ButtonLink>
                  <ButtonLink
                    href="/loan-application"
                    className="min-h-[44px] w-full justify-center text-[11px] font-bold uppercase"
                    onClick={() => setOpen(false)}
                  >
                    Get Funded <ArrowUpRight size={13} />
                  </ButtonLink>
                </div>

                {/* Direct Mayfair Concierge Contacts in Mobile Drawer */}
                <div className={cn("mt-3 pt-1 border-t flex items-center justify-between text-xs", isLight ? "border-[#E4DFD4] text-[#666460]" : "border-white/10 text-white/50")}>
                  <a
                    href="tel:+447930472993"
                    className={cn("flex min-h-[44px] items-center gap-1.5 transition-colors", isLight ? "hover:text-[#181818]" : "hover:text-white")}
                  >
                    <Phone size={11} className="text-legacy-red" />
                    <span>+44 7930 472993</span>
                  </a>
                  <a
                    href="mailto:Info@bsqcap.com"
                    className={cn("flex min-h-[44px] items-center gap-1.5 transition-colors", isLight ? "hover:text-[#181818]" : "hover:text-white")}
                  >
                    <Mail size={11} className="text-legacy-red" />
                    <span>Mayfair HQ</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
