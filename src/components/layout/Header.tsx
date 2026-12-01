"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CalendarCheck, ChevronDown, Mail, Menu, Phone, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { BSQLogo } from "@/components/ui/BSQLogo";
import { useTheme } from "@/components/theme/ThemeContext";
import { cn } from "@/lib/utils";
import { propertyJourneys } from "@/data/property-journeys";

const PROPERTY_HREF = "/property";

/** Property stays highlighted on its overview, listings, journeys and individual property pages */
function isNavActive(pathname: string, href: string) {
  if (href === PROPERTY_HREF) return pathname === href || pathname.startsWith(`${href}/`);
  return pathname === href;
}

const navItems = [
  { label: "Home", href: "/" },
  { label: "Financial Services", href: "/loans" },
  { label: "Property", href: "/property" },
  { label: "Asset Management", href: "/construction" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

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
              const isActive = isNavActive(pathname, item.href);
              if (item.href === PROPERTY_HREF) {
                return <DesktopPropertyMenu key={item.href} label={item.label} isActive={isActive} isLight={isLight} pathname={pathname} />;
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  suppressHydrationWarning
                  className={cn(
                    "focus-ring relative rounded-full px-2.5 xl:px-3 py-1 text-xs xl:text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap",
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
                  const isActive = isNavActive(pathname, item.href);
                  if (item.href === PROPERTY_HREF) {
                    return (
                      <MobilePropertyMenu
                        key={item.href}
                        label={item.label}
                        isActive={isActive}
                        isLight={isLight}
                        pathname={pathname}
                        onNavigate={() => setOpen(false)}
                      />
                    );
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "focus-ring flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold tracking-wide transition-colors",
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


/**
 * Desktop Property item: the word links to the overview, and the menu of journeys opens on hover,
 * on keyboard focus of the arrow, or by tapping the arrow on touch screens.
 */
function DesktopPropertyMenu({ label, isActive, isLight, pathname }: { label: string; isActive: boolean; isLight: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // True while the menu is open only because the mouse is over it
  const openedByHover = useRef(false);
  const menuId = useId();

  // A new page closes the menu
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) openedByHover.current = false;
  }, [open]);

  // Tapping or clicking anywhere else closes it; Escape closes it and returns focus to the arrow
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Hover only applies to a mouse; a short delay lets the pointer cross the gap into the menu
  const openOnHover = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!open) openedByHover.current = true;
    setOpen(true);
  };
  const closeOnLeave = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(() => {
      openedByHover.current = false;
      setOpen(false);
    }, 150);
  };

  // A mouse click on the arrow keeps a hover-opened menu open instead of closing it straight away
  const toggleMenu = () => {
    if (openedByHover.current) {
      openedByHover.current = false;
      setOpen(true);
      return;
    }
    setOpen((value) => !value);
  };

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center rounded-full"
      onPointerEnter={openOnHover}
      onPointerLeave={closeOnLeave}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      {isActive && <motion.span layoutId="activeNavPill" className="office-current" transition={{ type: "spring", stiffness: 350, damping: 30 }} />}
      <Link
        href={PROPERTY_HREF}
        aria-current={pathname === PROPERTY_HREF ? "page" : undefined}
        className={cn(
          "focus-ring relative z-10 flex items-center gap-1 rounded-full py-1 pl-2.5 pr-1 xl:pl-3 text-xs xl:text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap",
          isActive
            ? isLight ? "text-[#181818]" : "text-white"
            : isLight ? "text-[#232220] hover:text-black" : "text-white/70 hover:text-white"
        )}
      >
        <span>{label}</span>
      </Link>
      <button
        ref={toggleRef}
        type="button"
        aria-label={`${open ? "Hide" : "Show"} ${label.toLowerCase()} options`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={toggleMenu}
        className={cn(
          "focus-ring relative z-10 -ml-0.5 mr-1 grid h-6 w-6 place-items-center rounded-full transition-colors",
          isLight ? "text-[#232220] hover:text-black" : "text-white/70 hover:text-white"
        )}
      >
        <ChevronDown size={13} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>

      {/* pt bridges the gap below the bar so the menu stays open while the pointer moves into it */}
      <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <ul
              className={cn(
                "w-60 overflow-hidden rounded-xl border py-1 shadow-[0_18px_40px_rgba(24,24,24,0.14)]",
                isLight ? "border-[#E4DFD4] bg-[#FAF8F5]" : "border-white/15 bg-black/95"
              )}
            >
              {propertyJourneys.map((journey) => {
                const current = pathname === journey.href;
                return (
                  <li key={journey.href} className={cn("border-b last:border-b-0", isLight ? "border-[#ECE7DE]" : "border-white/10")}>
                    <Link
                      href={journey.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "focus-ring block px-4 py-2.5 transition-colors",
                        isLight ? "hover:bg-[#ECE7DE]/70" : "hover:bg-white/5",
                        current && (isLight ? "bg-legacy-red/[0.07]" : "bg-legacy-red/20")
                      )}
                    >
                      <span className={cn("block text-sm font-semibold", isLight ? "text-[#181818]" : "text-white")}>{journey.label}</span>
                      <span className={cn("mt-0.5 block text-xs", isLight ? "text-[#666460]" : "text-white/60")}>{journey.menuDescription}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}

/** Mobile Property row: the word links to the overview, the arrow expands the five journeys in place. */
function MobilePropertyMenu({
  label,
  isActive,
  isLight,
  pathname,
  onNavigate
}: {
  label: string;
  isActive: boolean;
  isLight: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  // Starts open when the visitor is already somewhere in Property
  const [expanded, setExpanded] = useState(isActive);
  const listId = useId();

  return (
    <div>
      <div
        className={cn(
          "flex items-center rounded-xl transition-colors",
          isLight ? (isActive ? "bg-legacy-red/10" : "") : isActive ? "bg-legacy-red/20" : ""
        )}
      >
        <Link
          href={PROPERTY_HREF}
          onClick={onNavigate}
          className={cn(
            "focus-ring flex min-h-[44px] flex-1 items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold tracking-wide transition-colors",
            isLight ? (isActive ? "text-[#181818]" : "text-[#232220] hover:text-black") : isActive ? "text-white" : "text-white/80"
          )}
        >
          {label}
        </Link>
        <button
          type="button"
          aria-label={`${expanded ? "Hide" : "Show"} ${label.toLowerCase()} options`}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((value) => !value)}
          className={cn("focus-ring grid h-[44px] w-[44px] shrink-0 place-items-center rounded-xl", isLight ? "text-[#232220]" : "text-white/80")}
        >
          <ChevronDown size={18} className={cn("transition-transform duration-200", expanded && "rotate-180")} />
        </button>
      </div>

      {expanded && (
        <ul id={listId} className={cn("mb-1 ml-3.5 border-l pl-2", isLight ? "border-[#E4DFD4]" : "border-white/10")}>
          {propertyJourneys.map((journey) => {
            const current = pathname === journey.href;
            return (
              <li key={journey.href}>
                <Link
                  href={journey.href}
                  aria-current={current ? "page" : undefined}
                  onClick={onNavigate}
                  className={cn(
                    "focus-ring flex min-h-[44px] items-center rounded-lg px-3 text-sm transition-colors",
                    isLight
                      ? current ? "font-semibold text-[#181818] bg-legacy-red/[0.07]" : "text-[#232220] hover:bg-[#ECE7DE]/60 hover:text-black"
                      : current ? "font-semibold text-white bg-legacy-red/20" : "text-white/75 hover:bg-white/5"
                  )}
                >
                  {journey.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
