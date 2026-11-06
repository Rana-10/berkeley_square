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
      className="focus-ring flex h-full min-h-[420px] w-full flex-col items-center justify-center gap-3 bg-theme-page-alt pb-24 text-sm font-semibold text-theme-primary transition-colors hover:text-legacy-red"
    >
      <MapPin size={24} className="text-legacy-red" />
      Show interactive map
    </button>
  );
}
