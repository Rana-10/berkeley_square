import type { ReactNode } from "react";
import { PageTransition } from "@/components/animations/PageTransition";

// A template remounts on every page change, which replays the transition
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
