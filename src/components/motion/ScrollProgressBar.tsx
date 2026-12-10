"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const bar = barRef.current;
      if (!bar) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          }
        );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: barRef }
  );

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-[74px] inset-x-0 z-40 h-[2px] pointer-events-none bg-gradient-to-r from-gold-500 via-gold-600 to-gold-200 origin-left scale-x-0 will-change-transform"
    />
  );
}
