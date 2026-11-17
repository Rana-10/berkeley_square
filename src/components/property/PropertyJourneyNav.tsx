"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { propertyJourneys } from "@/data/property-journeys";
import { cn } from "@/lib/utils";

const allListings = { label: "All properties", href: "/property/listings" };

/** The five property journeys as a row of tabs; scrolls sideways inside itself on narrow phones. */
export function PropertyJourneyNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const items = [...propertyJourneys.map(({ label, href }) => ({ label, href })), allListings];

  return (
    <nav aria-label="Property categories" className={cn("border-b border-theme-border", className)}>
      <ul className="-mb-px flex gap-6 overflow-x-auto overscroll-x-contain [scrollbar-width:none] sm:gap-8 [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-ring inline-flex min-h-[44px] items-center border-b-2 text-sm font-semibold transition-colors",
                  active
                    ? "border-legacy-red text-theme-primary"
                    : "border-transparent text-theme-muted hover:text-theme-primary"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
