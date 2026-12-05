"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CalendarCheck, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { BSQLogo } from "@/components/ui/BSQLogo";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

export function AdminSidebar() {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return null;
  }

  const navigation = [
    {
      name: "Appointments",
      href: "/admin/appointments",
      icon: CalendarCheck,
      current: pathname.startsWith("/admin/appointments")
    }
  ];

  return (
    <aside suppressHydrationWarning className="sticky top-0 h-screen w-64 shrink-0 overflow-y-auto border-r border-theme-border bg-theme-surface p-5 flex flex-col justify-between select-none">
      <div>
        {/* Brand Header */}
        <div suppressHydrationWarning className="flex items-center gap-3 border-b border-theme-border pb-5">
          <BSQLogo variant="mark" size="md" />
          <div>
            <span className="font-display text-sm font-bold tracking-tight text-theme-primary block">
              Berkeley Square
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-legacy-red font-bold">
              Admin Portal
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-6 space-y-1.5">
          <span className="px-3 text-[10px] font-mono uppercase tracking-widest text-theme-muted block mb-2">
            Management Portal
          </span>

          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold transition-all",
                  item.current
                    ? "bg-legacy-red text-white shadow-sm"
                    : "text-theme-muted hover:bg-theme-subtle hover:text-theme-primary"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} className={item.current ? "text-white" : "text-theme-muted"} />
                  <span>{item.name}</span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>

      {/* Footer Navigation */}
      <div className="border-t border-theme-border pt-4 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between border border-theme-border px-3 py-2 text-xs font-medium text-theme-secondary hover:border-legacy-red hover:text-theme-primary transition-all"
        >
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-legacy-red" />
            <span>View Public Site</span>
          </div>
          <ArrowUpRight size={13} />
        </Link>
        <AdminLogoutButton />
      </div>
    </aside>
  );
}
