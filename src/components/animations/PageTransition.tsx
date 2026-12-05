"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { BSQLogo } from "@/components/ui/BSQLogo";

// Path of the page shown last, so the first page load is never held back by the curtain
let lastPathname: string | null = null;

/**
 * Page change effect matching the property site: the BSQ logo screen covers the page
 * below the header for a moment, then fades away as the new page rises into place.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isNavigation] = useState(() => lastPathname !== null && lastPathname !== pathname);

  useEffect(() => {
    lastPathname = pathname;
  }, [pathname]);

  if (!isNavigation || pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      <div className="page-curtain" aria-hidden="true">
        <BSQLogo size="xl" priority />
        <span className="h-0.5 w-24 bg-button motion-safe:animate-pulse" />
      </div>
      <div className="page-enter">{children}</div>
    </>
  );
}
