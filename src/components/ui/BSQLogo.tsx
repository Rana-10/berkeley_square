"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export interface BSQLogoProps {
  variant?: "mark" | "horizontal" | "full" | "icon";
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showTagline?: boolean;
  priority?: boolean;
}

export function BSQLogo({
  variant = "horizontal",
  theme = "light",
  size = "md",
  className,
  showTagline = true,
  priority = false,
}: BSQLogoProps) {
  // Mark / Icon only variant (The emblem with vertical bars, red circle and B)
  if (variant === "mark" || variant === "icon") {
    const sizeClasses = {
      sm: "h-8 w-8 sm:h-9 sm:w-9",
      md: "h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12",
      lg: "h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16",
      xl: "h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24",
    }[size];

    return (
      <div
        suppressHydrationWarning
        className={cn(
          "group relative flex shrink-0 items-center justify-center transition-all duration-300 hover:scale-105",
          sizeClasses,
          className
        )}
      >
        <Image
          suppressHydrationWarning
          src={theme === "dark" ? "/branding/bsq-emblem-dark.png" : "/branding/bsq-emblem.png"}
          alt="Berkeley Square Capital Emblem"
          width={196}
          height={184}
          priority={priority}
          className="h-full w-auto object-contain transition-all duration-300 filter drop-shadow-[0_2px_8px_rgba(225,18,45,0.25)]"
        />
      </div>
    );
  }

  // Full Stacked Logo (Exact Square Logo as provided by user)
  if (variant === "full") {
    const sizeClasses = {
      sm: "h-14 w-14 sm:h-16 sm:w-16",
      md: "h-20 w-20 sm:h-24 sm:w-24",
      lg: "h-28 w-28 sm:h-32 sm:w-32",
      xl: "h-36 w-36 sm:h-44 sm:w-44",
    }[size];

    return (
      <div
        suppressHydrationWarning
        className={cn("inline-flex flex-col items-center select-none", className)}
      >
        <Image
          suppressHydrationWarning
          src={theme === "dark" ? "/branding/bsq-logo-dark.png" : "/branding/bsq-logo.png"}
          alt="Berkeley Square Capital - Your Key to a Better Future"
          width={250}
          height={250}
          priority={priority}
          className={cn("object-contain transition-transform duration-300 hover:scale-105 filter drop-shadow-[0_4px_16px_rgba(225,18,45,0.2)]", sizeClasses)}
        />
      </div>
    );
  }

  // Horizontal Brand Lockup (Optimized for Header, Navbar & Footer)
  const heightClasses = {
    sm: "h-7 sm:h-8",
    md: "h-8 sm:h-9 lg:h-10",
    lg: "h-9 sm:h-10 lg:h-11",
    xl: "h-11 sm:h-12 lg:h-14",
  }[size];

  return (
    <div
      suppressHydrationWarning
      className={cn("group inline-flex items-center select-none shrink-0 transition-transform duration-300 hover:scale-105", className)}
    >
      <Image
        suppressHydrationWarning
        src={theme === "dark" ? "/branding/bsq-logo-horizontal-dark.png" : "/branding/bsq-logo-horizontal.png"}
        alt="Berkeley Square Capital - Your Key to a Better Future"
        width={400}
        height={80}
        priority={priority}
        className={cn("w-auto object-contain filter drop-shadow-[0_1px_6px_rgba(225,18,45,0.2)]", heightClasses)}
      />
    </div>
  );
}
