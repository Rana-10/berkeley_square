"use client";

import { GripVertical } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionIntro } from "@/components/ui/Editorial";

const before = "/images/editorial/refurbishment-before.webp";
const after = "/images/editorial/property.webp";
const imageSizes = "(min-width: 1024px) 55vw, 100vw";

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  useEffect(() => {
    if (!dragging) return;

    const onMove = (event: PointerEvent) => updatePosition(event.clientX);
    const onUp = () => setDragging(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    // Fires when the browser takes over a touch to scroll the page instead
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragging, updatePosition]);

  return (
    <section className="border-y border-theme-border bg-theme-page-alt py-6 sm:py-8" aria-labelledby="asset-refurbishment-title">
      <div className="container grid items-center gap-4 lg:grid-cols-[.85fr_1.15fr] lg:gap-7">
        <SectionIntro
          id="asset-refurbishment-title"
          eyebrow="Strategic Refurbishment"
          title="From potential to completed detail."
          description="Drag the slider to see an illustrative example of structural refurbishment and high-specification architectural delivery."
        />

        <div
          ref={containerRef}
          className="compare-slider relative min-w-0 aspect-[16/10] select-none overflow-hidden touch-pan-y focus-within:ring-2 focus-within:ring-button focus-within:ring-offset-4"
          onPointerDown={(event) => {
            setDragging(true);
            updatePosition(event.clientX);
          }}
        >
          <Image src={after} alt="Illustrative completed interior" fill sizes={imageSizes} className="object-cover" />

          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image src={before} alt="Illustrative interior during refurbishment" fill sizes={imageSizes} className="object-cover" />
          </div>

          <div
            className="compare-handle"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <span className="compare-handle-ring">
              <GripVertical size={18} className="text-theme-primary" />
            </span>
          </div>

          <span className="absolute left-4 top-4 bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
            Before
          </span>
          <span className="absolute right-4 top-4 bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
            After
          </span>

          <input
            aria-label="Compare before and after"
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
      </div>
    </section>
  );
}
