"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { galleryImages } from "@/data/gallery";

type GalleryImage = (typeof galleryImages)[number];

type GalleryLightboxContextValue = {
  active: GalleryImage | null;
  openImage: (image: GalleryImage) => void;
  closeImage: () => void;
};

const GalleryLightboxContext = createContext<GalleryLightboxContextValue | null>(null);

function useGalleryLightbox() {
  const context = useContext(GalleryLightboxContext);

  if (!context) {
    throw new Error("Gallery lightbox components must be used inside GalleryLightboxProvider.");
  }

  return context;
}

export function GalleryLightboxProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<GalleryImage | null>(null);
  const value = useMemo(
    () => ({
      active,
      openImage: setActive,
      closeImage: () => setActive(null)
    }),
    [active]
  );

  return (
    <GalleryLightboxContext.Provider value={value}>
      {children}
      <GalleryLightboxModal />
    </GalleryLightboxContext.Provider>
  );
}

export function GalleryLightboxTrigger({ image, children }: { image: GalleryImage; children: ReactNode }) {
  const { openImage } = useGalleryLightbox();

  return (
    <button type="button" onClick={() => openImage(image)} className="focus-ring portfolio-item">
      {children}
    </button>
  );
}

function GalleryLightboxModal() {
  const { active, closeImage } = useGalleryLightbox();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  if (!active) {
    return null;
  }

  return (
    <dialog ref={dialog} onClose={closeImage} aria-label={active.category} className="portfolio-dialog">
      <button onClick={() => dialog.current?.close()} className="focus-ring absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center bg-black/80 text-white" aria-label="Close image">
        <X />
      </button>
      <div className="relative h-[78vh] w-full max-w-5xl">
        <Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-contain" />
      </div>
    </dialog>
  );
}
