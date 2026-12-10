"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  EDITORIAL_EASE,
  LAYOUT_CHANGE_EVENT,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

const HERO_CASCADE_SELECTORS = [
  '[data-gsap="hero-badge"]',
  '[data-gsap="hero-title"]',
  '[data-gsap="hero-subtitle"]',
  '[data-gsap="hero-ctas"]',
  '[data-gsap="hero-hours"]',
] as const;

export function GsapPageChoreography({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Immediate above-the-fold Hero editorial entrance
        const heroCascadeTargets = HERO_CASCADE_SELECTORS.map((selector) =>
          root.querySelector<HTMLElement>(selector)
        ).filter((el): el is HTMLElement => el !== null);
        const heroPortrait = root.querySelector<HTMLElement>(
          '[data-gsap="hero-portrait"]'
        );

        if (heroCascadeTargets.length > 0 || heroPortrait) {
          const tl = gsap.timeline({
            defaults: { ease: EDITORIAL_EASE },
          });

          if (heroCascadeTargets.length > 0) {
            tl.from(
              heroCascadeTargets,
              {
                y: 22,
                opacity: 0,
                duration: 0.65,
                stagger: 0.08,
                clearProps: "transform",
              },
              0
            );
          }

          if (heroPortrait) {
            tl.from(
              heroPortrait,
              {
                y: 18,
                scale: 1.03,
                opacity: 0,
                duration: 0.8,
                clearProps: "transform",
              },
              0
            );
          }
        }

        // Editorial gold divider lines
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="gold-line"]', root)
          .forEach((el) => {
            const origin = el.dataset.gsapOrigin || "left center";
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: origin },
              {
                scaleX: 1,
                duration: 0.75,
                ease: EDITORIAL_EASE,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

        // Section headings and editorial blocks
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="reveal-up"]', root)
          .forEach((el) => {
            gsap.from(el, {
              y: 24,
              opacity: 0,
              duration: 0.7,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            });
          });

        // Staggered item groups (cards, trust metrics, FAQs, steps)
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="stagger-group"]', root)
          .forEach((group) => {
            const items = gsap.utils.toArray<HTMLElement>(
              '[data-gsap="stagger-item"]',
              group
            );
            if (items.length === 0) {
              return;
            }

            gsap.from(items, {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.09,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
              },
            });
          });

        // Process timeline scrubbed connector line
        const processSection = root.querySelector<HTMLElement>("#proceso");
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="process-line"]', root)
          .forEach((el) => {
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: processSection ?? el,
                  start: "top 75%",
                  end: "center 45%",
                  scrub: 0.6,
                },
              }
            );
          });

        // About section architectural parallax, gold offset frame, and seal
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="about-parallax"]', root)
          .forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -6, scale: 1.08 },
              {
                yPercent: 6,
                scale: 1.08,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>('[data-gsap="about-frame"]', root)
          .forEach((el) => {
            gsap.from(el, {
              x: -10,
              y: -10,
              opacity: 0,
              duration: 0.75,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
              },
            });
          });

        gsap.utils
          .toArray<HTMLElement>('[data-gsap="about-seal"]', root)
          .forEach((el) => {
            gsap.from(el, {
              y: 16,
              opacity: 0,
              duration: 0.65,
              delay: 0.15,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            });
          });

        // Footer editorial headline
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="footer-headline"]', root)
          .forEach((el) => {
            gsap.from(el, {
              y: 32,
              opacity: 0,
              duration: 0.8,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            });
          });
      });

      // Subtle desktop-only scrubbed Hero parallax
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
        () => {
          const heroSection = root.querySelector<HTMLElement>("#inicio");
          const heroTexture = root.querySelector<HTMLElement>(
            '[data-gsap="hero-texture-parallax"]'
          );
          const heroPortraitParallax = root.querySelector<HTMLElement>(
            '[data-gsap="hero-portrait-parallax"]'
          );

          if (heroTexture) {
            gsap.fromTo(
              heroTexture,
              { yPercent: -4 },
              {
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                  trigger: heroSection ?? heroTexture,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          if (heroPortraitParallax) {
            gsap.fromTo(
              heroPortraitParallax,
              { yPercent: 0 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: heroSection ?? heroPortraitParallax,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef }
  );

  useEffect(() => {
    let isMounted = true;
    let resizeTimeoutId: number | null = null;
    let rafId: number | null = null;

    const scheduleRefresh = () => {
      if (!isMounted) {
        return;
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (isMounted) {
          ScrollTrigger.refresh();
        }
      });
    };

    const handleResize = () => {
      if (resizeTimeoutId !== null) {
        window.clearTimeout(resizeTimeoutId);
      }
      resizeTimeoutId = window.setTimeout(() => {
        resizeTimeoutId = null;
        scheduleRefresh();
      }, 150);
    };

    const handleLayoutChange = () => {
      scheduleRefresh();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener(LAYOUT_CHANGE_EVENT, handleLayoutChange);

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        scheduleRefresh();
      });
    }

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
      window.removeEventListener(LAYOUT_CHANGE_EVENT, handleLayoutChange);
      if (resizeTimeoutId !== null) {
        window.clearTimeout(resizeTimeoutId);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
