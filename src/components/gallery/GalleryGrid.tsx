import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { GalleryLightboxProvider, GalleryLightboxTrigger } from "./GalleryLightbox";

export function GalleryGrid() {
  return (
    <GalleryLightboxProvider>
      <div className="portfolio-gallery">
        {galleryImages.map((image) => (
          <GalleryLightboxTrigger key={image.src} image={image}>
            <span className="portfolio-image">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, 60vw" className="object-cover" />
            </span>
            <span className="portfolio-caption">{image.category}<Maximize2 size={16} aria-hidden="true" /></span>
          </GalleryLightboxTrigger>
        ))}
      </div>
    </GalleryLightboxProvider>
  );
}
