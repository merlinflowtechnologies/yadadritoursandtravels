"use client";

import { useEffect, useRef } from "react";

/**
 * Displays a scroll-driven golden progress bar at the top of the viewport,
 * using native CSS `animation-timeline: scroll()` with a passive scroll
 * listener fallback for browsers without support.
 */
export function RoadScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    if (
      typeof window === "undefined" ||
      CSS.supports("animation-timeline", "scroll()") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-transparent"
    >
      <div
        ref={barRef}
        className="highway-progress-bar h-full w-full shadow-gold"
      />
    </div>
  );
}
