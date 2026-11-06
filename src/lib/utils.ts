import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Must match images.remotePatterns in next.config.mjs. next/image throws on any other host,
// and listings can hold admin-entered URLs, so anything else has to skip the optimiser.
const OPTIMIZED_IMAGE_HOSTS = new Set(["images.unsplash.com", "res.cloudinary.com"]);

export function canOptimizeImage(src: string) {
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" && OPTIMIZED_IMAGE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}
