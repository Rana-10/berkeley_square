"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import type { NavMenu } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Same-site paths use client navigation; addresses on the other site are plain links. */
function MenuLink({ href, className, onClick, children }: { href: string; className?: string; onClick?: () => void; children: ReactNode }) {
  if (href.startsWith("/")) {
    return <Link href={href} className={className} onClick={onClick}>{children}</Link>;
  }
  return <a href={href} className={className} onClick={onClick}>{children}</a>;
}

/** "New" marker: plain small capitals, no badge shape. */
export function NewLabel({ className }: { className?: string }) {
  return <span className={cn("text-[9px] font-bold uppercase tracking-[0.14em] text-button", className)}>New</span>;
}

/** The menu's own page is open, e.g. /trade-finance for the Trade Finance menu. */
function isMenuActive(menu: NavMenu, pathname: string) {
  return Boolean(menu.href?.startsWith("/") && pathname === menu.href);
}

/**
 * Desktop dropdown: the label is a button that opens the panel on hover, on click or tap,
 * or from the keyboard. The panel lists each service with a one-line description.
 */
export function DesktopNavMenu({ menu, isLight, pathname }: { menu: NavMenu; isLight: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // True while the menu is open only because the mouse is over it
  const openedByHover = useRef(false);
  const menuId = useId();
  const isActive = isMenuActive(menu, pathname);

  // A new page closes the menu
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) openedByHover.current = false;
  }, [open]);

  // Tapping or clicking anywhere else closes it; Escape closes it and returns focus to the button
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

  // A mouse click keeps a hover-opened menu open instead of closing it straight away
  const toggleMenu = () => {
    if (openedByHover.current) {
      openedByHover.current = false;
      setOpen(true);
      return;
    }
    setOpen((value) => !value);
  };

  const close = () => setOpen(false);
  const twoColumns = menu.columns === 2;
  const labelClass = cn(
    "focus-ring relative z-10 flex items-center gap-1 py-1 text-xs xl:text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap",
    isActive || open
      ? isLight ? "text-[#181818]" : "text-white"
      : isLight ? "text-[#232220] hover:text-black" : "text-white/70 hover:text-white"
  );

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center"
      onPointerEnter={openOnHover}
      onPointerLeave={closeOnLeave}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      {/* The label opens the menu's page; the arrow beside it opens the list (hover also opens it) */}
      {menu.href ? (
        <MenuLink href={menu.href} onClick={close} className={cn(labelClass, "pl-2.5 xl:pl-3")}>
          {isActive && (
            <motion.span layoutId="activeNavPill" className="office-current" transition={{ type: "spring", stiffness: 350, damping: 30 }} />
          )}
          <span>{menu.label}</span>
          {menu.isNew && <NewLabel className="ml-0.5" />}
        </MenuLink>
      ) : null}
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={menu.href ? `Show ${menu.label} menu` : undefined}
        onClick={toggleMenu}
        className={cn(labelClass, menu.href ? "pl-1 pr-2.5 xl:pr-3" : "px-2.5 xl:px-3")}
      >
        {!menu.href && (
          <>
            <span>{menu.label}</span>
            {menu.isNew && <NewLabel className="ml-0.5" />}
          </>
        )}
        <ChevronDown size={13} aria-hidden="true" className={cn("transition-transform duration-200", open && "rotate-180")} />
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
              className={cn(
                "border-x border-b border-t-2 border-t-button px-6 pb-5 pt-5 shadow-[0_18px_40px_rgba(24,24,24,0.14)]",
                twoColumns ? "w-[38rem]" : "w-[21rem]",
                isLight ? "border-x-[#E4DFD4] border-b-[#E4DFD4] bg-[#FAF8F5]" : "border-x-white/15 border-b-white/15 bg-black/95"
              )}
            >
              <p className="flex items-baseline gap-2.5">
                <span className={cn("display text-xl leading-tight", isLight ? "text-[#181818]" : "text-white")}>{menu.label}</span>
                {menu.isNew && <NewLabel />}
              </p>

              <ul className={cn("mt-3 grid", twoColumns && "grid-cols-2 gap-x-8")}>
                {menu.items.map((item) => (
                  <li key={item.href} className={cn("border-t", isLight ? "border-[#E4DFD4]" : "border-white/10")}>
                    <MenuLink href={item.href} onClick={close} className="focus-ring group block py-3">
                      <span
                        className={cn(
                          "flex flex-wrap items-center gap-x-1.5 text-sm font-semibold transition-colors group-hover:text-button",
                          isLight ? "text-[#181818]" : "text-white"
                        )}
                      >
                        {item.label}
                        {item.external && <ArrowUpRight size={14} aria-hidden="true" />}
                        {item.tag && <span className="text-[10px] font-bold uppercase tracking-wider text-button">{item.tag}</span>}
                      </span>
                      <span className={cn("mt-0.5 block text-xs leading-snug", isLight ? "text-[#666460]" : "text-white/60")}>
                        {item.description}
                      </span>
                    </MenuLink>
                  </li>
                ))}
              </ul>

              {menu.href && (
                <MenuLink
                  href={menu.href}
                  onClick={close}
                  className={cn(
                    "focus-ring mt-1 flex items-center gap-1.5 border-t pt-3 text-[11px] font-bold uppercase tracking-wider text-button hover:underline",
                    isLight ? "border-[#E4DFD4]" : "border-white/10"
                  )}
                >
                  View all {menu.label} <ArrowRight size={13} aria-hidden="true" />
                </MenuLink>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Mobile dropdown: the label expands its options in place. */
export function MobileNavMenu({ menu, isLight, onNavigate }: { menu: NavMenu; isLight: boolean; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const itemClass = cn(
    "focus-ring flex min-h-[44px] items-center justify-between gap-2 px-3 text-sm transition-colors",
    isLight ? "text-[#232220] hover:bg-[#ECE7DE]/60 hover:text-black" : "text-white/75 hover:bg-white/5"
  );

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setExpanded((value) => !value)}
        className={cn(
          "focus-ring flex min-h-[44px] w-full items-center justify-between px-3.5 py-2.5 text-sm font-semibold tracking-wide transition-colors",
          isLight ? "text-[#232220] hover:bg-[#ECE7DE]/60 hover:text-black" : "text-white/80 hover:bg-white/5"
        )}
      >
        <span className="flex items-center gap-2">
          {menu.label}
          {menu.isNew && <NewLabel />}
        </span>
        <ChevronDown size={18} aria-hidden="true" className={cn("transition-transform duration-200", expanded && "rotate-180")} />
      </button>

      {expanded && (
        <ul id={listId} className={cn("mb-1 ml-3.5 border-l pl-2", isLight ? "border-[#E4DFD4]" : "border-white/10")}>
          {menu.href && (
            <li>
              <MenuLink href={menu.href} onClick={onNavigate} className={cn(itemClass, "font-semibold")}>
                View all {menu.label}
                <ArrowRight size={14} aria-hidden="true" className="shrink-0 text-button" />
              </MenuLink>
            </li>
          )}
          {menu.items.map((item) => (
            <li key={item.href}>
              <MenuLink href={item.href} onClick={onNavigate} className={itemClass}>
                <span>
                  {item.label}
                  {item.tag && <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-button">{item.tag}</span>}
                </span>
                {item.external && <ArrowUpRight size={14} aria-hidden="true" className="shrink-0 text-button" />}
              </MenuLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
