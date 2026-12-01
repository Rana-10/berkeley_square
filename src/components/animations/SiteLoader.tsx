import { BSQLogo } from "@/components/ui/BSQLogo";

export function SiteLoader() {
  return (
    <div
      role="status"
      aria-label="Loading Berkeley Square Capital"
      className="grid min-h-[100svh] place-content-center justify-items-center gap-4 bg-white"
    >
      <BSQLogo size="xl" priority />
      <span aria-hidden="true" className="h-0.5 w-24 bg-button motion-safe:animate-pulse" />
    </div>
  );
}
