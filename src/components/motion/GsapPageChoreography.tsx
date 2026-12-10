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

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Reduced motion: the pre-paint guard is never applied by the inline
        // script, but clear it defensively so content can never stay hidden.
        document.documentElement.classList.remove("gsap-preload");
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Reveal only what starts below the first fold. Anything already in the
        // initial viewport (e.g. TrustBar on tall monitors) would otherwise flash
        // 1 -> 0 -> 1 when ScrollTrigger fires on creation right after hydration.
        const isInInitialViewport = (el: HTMLElement) =>
          el.getBoundingClientRect().top < window.innerHeight * 0.96;

        // Immediate above-the-fold Hero editorial entrance
        const heroEls = {
          badge: root.querySelector<HTMLElement>('[data-gsap="hero-badge"]'),
          title: root.querySelector<HTMLElement>('[data-gsap="hero-title"]'),
          subtitle: root.querySelector<HTMLElement>('[data-gsap="hero-subtitle"]'),
          ctas: root.querySelector<HTMLElement>('[data-gsap="hero-ctas"]'),
          hours: root.querySelector<HTMLElement>('[data-gsap="hero-hours"]'),
        };
        const heroCascadeTargets = HERO_CASCADE_SELECTORS.map((selector) =>
          root.querySelector<HTMLElement>(selector)
        ).filter((el): el is HTMLElement => el !== null);
        const heroPortrait = root.querySelector<HTMLElement>(
          '[data-gsap="hero-portrait"]'
        );

        if (heroCascadeTargets.length > 0 || heroPortrait) {
          // 1. Pin the starting state with GSAP while the CSS guard still holds,
          //    so no frame can paint the SSR content and then hide it.
          gsap.set(heroCascadeTargets, { opacity: 0, y: 14 });
          if (heroPortrait) {
            gsap.set(heroPortrait, { opacity: 0, y: 14, scale: 1.02 });
          }

          // 2. Release the CSS guard in the same tick: CSS and GSAP hand over
          //    with zero frames of visible flash.
          document.documentElement.classList.remove("gsap-preload");

          // 3. Animate to the final state (no `.from()`), title and portrait
          //    moving together as one composition.
          const tl = gsap.timeline({
            defaults: { ease: EDITORIAL_EASE },
          });

          if (heroEls.badge) {
            tl.to(
              heroEls.badge,
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                clearProps: "transform,opacity",
              },
              0
            );
          }

          const titleAndPortrait = [heroEls.title, heroPortrait].filter(
            (el): el is HTMLElement => el !== null
          );
          if (titleAndPortrait.length > 0) {
            tl.to(
              titleAndPortrait,
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.65,
                clearProps: "transform,opacity",
              },
              0.04
            );
          }

          if (heroEls.subtitle) {
            tl.to(
              heroEls.subtitle,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0.1
            );
          }

          if (heroEls.ctas) {
            tl.to(
              heroEls.ctas,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0.16
            );
          }

          if (heroEls.hours) {
            tl.to(
              heroEls.hours,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0.22
            );
          }
        } else {
          // No Hero targets in scope (e.g. a page without the Hero): never leave
          // the guard class behind.
          document.documentElement.classList.remove("gsap-preload");
        }

        // Editorial gold divider lines
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="gold-line"]', root)
          .forEach((el) => {
            if (isInInitialViewport(el)) {
              return;
            }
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
            if (isInInitialViewport(el)) {
              return;
            }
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
            if (isInInitialViewport(group)) {
              return;
            }
            const items = gsap.utils.toArray<HTMLElement>(
              '[data-gsap="stagger-item"]',
              group
            );
            if (items.length === 0) {
              return;
            }

            gsap.from(items, {
              y: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.05,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
              },
            });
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
            if (isInInitialViewport(el)) {
              return;
            }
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

        // If the motion preference flips mid-session (or the component unmounts)
        // never leave the Hero stuck on the hidden start state.
        return () => {
          document.documentElement.classList.remove("gsap-preload");
          gsap.set(
            [...heroCascadeTargets, ...(heroPortrait ? [heroPortrait] : [])],
            { clearProps: "transform,opacity,scale" }
          );
        };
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

          // Process timeline scrubbed connector line (desktop only)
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

          // About section architectural parallax (desktop only)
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
