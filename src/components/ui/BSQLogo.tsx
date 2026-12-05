import Image from "next/image";
import { cn } from "@/lib/utils";

const sizes = {
  full: {
    sm: "size-14 sm:size-16",
    md: "size-20 sm:size-24",
    lg: "size-28 sm:size-32",
    xl: "size-36 sm:size-44"
  },
  mark: {
    sm: "size-8 sm:size-9",
    md: "size-10 sm:size-11 lg:size-12",
    lg: "size-12 sm:size-14 lg:size-16",
    xl: "size-16 sm:size-20 lg:size-24"
  }
};

interface BSQLogoProps {
  variant?: keyof typeof sizes;
  size?: keyof typeof sizes.full;
  className?: string;
  priority?: boolean;
}

export function BSQLogo({ variant = "full", size = "md", className, priority = false }: BSQLogoProps) {
  return (
    <Image
      src="/branding/bsq-official-white.png"
      alt="Berkeley Square Capital - Your Key to a Better Future"
      width={500}
      height={500}
      unoptimized
      priority={priority}
      className={cn("block shrink-0 bg-white object-contain", sizes[variant][size], className)}
    />
  );
}
