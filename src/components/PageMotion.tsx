"use client";

import { ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";

export type MotionPreset =
  | "reveal3d"
  | "editorialLeft"
  | "editorialRight"
  | "isometric"
  | "cruise"
  | "unfold"
  | "portal"
  | "polaroid"
  | "beacon";

interface PageMotionProps {
  children: ReactNode;
  preset?: MotionPreset;
  delayMs?: number;
  index?: number;
  className?: string;
}

const emptySubscribe = () => () => {};
function getReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getTransform(
  preset: MotionPreset,
  visible: boolean,
  index: number
): string {
  if (visible) {
    return "perspective(1200px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skewX(0deg) scale(1)";
  }

  switch (preset) {
    case "editorialLeft":
      return "translate3d(-44px, 0, 0) scale(0.98)";
    case "editorialRight":
      return "translate3d(44px, 0, 0) scale(0.98)";
    case "isometric":
      return "perspective(1200px) translate3d(-22px, 34px, -40px) rotateZ(-2deg) scale(0.94)";
    case "cruise":
      return "translate3d(-60px, 12px, 0) skewX(3deg) scale(0.97)";
    case "unfold":
      return "perspective(1200px) rotateY(-18deg) translate3d(24px, 16px, 0) scale(0.95)";
    case "portal":
      return "perspective(1100px) translate3d(0, 20px, -90px) scale(0.86)";
    case "polaroid": {
      const angle = index % 2 === 0 ? -4 : 4;
      return `translate3d(0, 32px, 0) rotateZ(${angle}deg) scale(0.93)`;
    }
    case "beacon":
      return "translate3d(0, 42px, 0) scale(0.94)";
    case "reveal3d":
    default:
      return "perspective(1200px) rotateX(10deg) translate3d(0, 26px, 0) scale(0.97)";
  }
}

export function PageMotion({
  children,
  preset = "reveal3d",
  delayMs = 0,
  index = 0,
  className = "",
}: PageMotionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useSyncExternalStore(
    emptySubscribe,
    getReducedMotion,
    () => false
  );
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const revealIfInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
        rafId = window.requestAnimationFrame(() => {
          setRevealed(true);
        });
        return true;
      }
      return false;
    };

    if (revealIfInView()) {
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "60px 0px 60px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const isVisible = reducedMotion || revealed;

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: preset === "cruise" ? "720ms" : "680ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delayMs}ms`,
        transform: getTransform(preset, isVisible, index),
        opacity: isVisible ? 1 : 0,
      }}
      className={className}
    >
      {children}
    </div>
  );
}
