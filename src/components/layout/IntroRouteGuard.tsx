"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { markIntroHandled } from "@/lib/intro-state";

/**
 * Marks the intro loader as handled if the visitor lands directly on a
 * non-home route (e.g., /sita or /glossary), so navigating back to /
 * goes straight to the Word Cloud without showing the intro.
 */
export function IntroRouteGuard() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      markIntroHandled();
    }
  }, [pathname]);

  return null;
}
