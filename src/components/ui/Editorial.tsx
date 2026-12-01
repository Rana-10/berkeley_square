import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Shared building blocks for the minimal, card-free page style: thin rules and whitespace
// instead of boxes, one ink colour for type, and red used only as an accent.

export const editorialMainClass = "bg-theme-page pt-32 lining-nums sm:pt-40";
export const editorialSectionClass = "mt-20 lg:mt-28";

type KeyFigure = { label: string; value: string; caption: string };

export function KeyFigures({ items, className }: { items: KeyFigure[]; className?: string }) {
  return (
    <dl className={cn("mt-14 border-y border-theme-primary lg:mt-20 lg:grid lg:grid-cols-4", className)}>
      {items.map((item, index) => (
        <div
          key={item.label}
          className={cn(
            "grid grid-cols-[1fr_auto] gap-x-6 py-5 lg:flex lg:flex-col lg:px-8 lg:py-8 lg:first:pl-0 lg:last:pr-0",
            index > 0 && "border-t border-theme-border lg:border-l lg:border-t-0"
          )}
        >
          <dt className="text-sm font-semibold text-theme-primary">{item.label}</dt>
          <dd className="display row-span-2 text-right text-xl text-theme-primary sm:text-2xl lg:order-first lg:mb-3 lg:text-left lg:text-[1.75rem] lg:leading-tight">
            {item.value}
          </dd>
          <dd className="mt-1 text-xs leading-relaxed text-theme-muted">{item.caption}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  id
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2 id={id} className="display text-3xl leading-tight text-theme-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-relaxed text-theme-secondary">{description}</p> : null}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="focus-ring group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-theme-primary underline decoration-legacy-red decoration-1 underline-offset-[6px] transition-colors hover:text-legacy-red"
    >
      {children}
      <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function DashList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-theme-secondary">
          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-legacy-red" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-theme-border py-3 last:border-b">
      <dt className="shrink-0 text-theme-muted">{label}</dt>
      <dd className="text-right font-semibold text-theme-primary">{value}</dd>
    </div>
  );
}

/** A full-width row: heading and text on the left, details on the right, action last. */
export function EditorialRow({ intro, details, action }: { intro: ReactNode; details: ReactNode; action?: ReactNode }) {
  return (
    <article className="grid grid-cols-1 gap-8 border-b border-theme-border py-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6 lg:py-14">
      <div className="lg:col-span-5">{intro}</div>
      <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2">{details}</div>
      {action ? <div className="lg:col-span-5 lg:self-end">{action}</div> : null}
    </article>
  );
}

export function ClosingSection({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow?: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className={cn(editorialSectionClass, "flex flex-col gap-8 border-t border-theme-primary pt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16")}>
      <div className="max-w-2xl">
        {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
        <h2 className="display text-3xl leading-tight text-theme-primary sm:text-4xl">{title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-theme-secondary sm:text-base">{description}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">{children}</div>
    </section>
  );
}
