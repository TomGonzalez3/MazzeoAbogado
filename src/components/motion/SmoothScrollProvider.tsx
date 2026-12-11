"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const NAV_SCROLL_OFFSET = -76;

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Keep touch scrolling 100% native on mobile: no gesture hijacking.
      syncTouch: false,
    });

    const rootEl = document.documentElement;
    const ensureLenisActiveClass = () => {
      if (!rootEl.classList.contains("lenis-active")) {
        rootEl.classList.add("lenis-active");
      }
    };

    ensureLenisActiveClass();
    const classObserver = new MutationObserver(ensureLenisActiveClass);
    classObserver.observe(rootEl, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const eventTarget = event.target;
      if (!(eventTarget instanceof Element)) {
        return;
      }

      const anchor = eventTarget.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      let target: HTMLElement | null = null;
      try {
        target = document.querySelector<HTMLElement>(href);
      } catch {
        const id = decodeURIComponent(href.slice(1));
        target = document.getElementById(id);
      }

      if (!target) {
        return;
      }

      event.preventDefault();

      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }

      lenis.scrollTo(target, { offset: NAV_SCROLL_OFFSET });

      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      classObserver.disconnect();
      gsap.ticker.remove(update);
      document.removeEventListener("click", handleAnchorClick);
      rootEl.classList.remove("lenis-active");
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
