"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

/** Holds back Google Maps, a few hundred KB of scripts, until the visitor asks for it. */
export function ClickToLoadMap({ src, title, className }: { src: string; title: string; className?: string }) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return <iframe id="map" title={title} src={src} className={className} />;
  }

  return (
    <button
      id="map"
      type="button"
      onClick={() => setLoaded(true)}
      className="focus-ring group flex h-full w-full flex-col items-center justify-center gap-3 bg-theme-page-alt px-4 text-sm font-semibold text-theme-primary outline-offset-[-3px] transition-colors hover:text-button"
    >
      <span className="grid size-12 place-items-center rounded-full border border-theme-border bg-theme-surface text-button group-hover:border-button">
        <MapPin size={23} aria-hidden="true" />
      </span>
      Show interactive map
    </button>
  );
}
