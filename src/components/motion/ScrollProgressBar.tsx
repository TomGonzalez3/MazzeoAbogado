"use client";

import { useEffect, useRef } from "react";
import { LAYOUT_CHANGE_EVENT } from "@/lib/gsap";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (
      !bar ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    let lastWidth = window.innerWidth;
    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const scheduleProgress = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateProgress);
    };

    const recalcBounds = () => {
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scheduleProgress();
    };

    const handleResize = () => {
      const nextWidth = window.innerWidth;
      if (Math.abs(nextWidth - lastWidth) <= 2) return;
      lastWidth = nextWidth;
      recalcBounds();
    };

    recalcBounds();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener(LAYOUT_CHANGE_EVENT, recalcBounds);

    return () => {
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener(LAYOUT_CHANGE_EVENT, recalcBounds);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[3px] pointer-events-none bg-gradient-to-r from-gold-500 via-gold-600 to-gold-200 origin-left scale-x-0 will-change-transform"
    />
  );
}
