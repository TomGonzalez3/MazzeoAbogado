"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  EDITORIAL_EASE,
  LAYOUT_CHANGE_EVENT,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

type IdleCapableWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function GsapPageChoreography({
  children,
  introActive = false,
}: {
  children: ReactNode;
  introActive?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const heroPlayedRef = useRef(false);
  const introActiveRef = useRef(introActive);

  useEffect(() => {
    introActiveRef.current = introActive;
    if (!introActive && heroTimelineRef.current && !heroPlayedRef.current) {
      heroPlayedRef.current = true;
      heroTimelineRef.current.delay(0.14).play(0);
    }
  }, [introActive]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) {
        return;
      }

      ScrollTrigger.config({ ignoreMobileResize: true });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Reduced motion: the pre-paint guard is never applied by the inline
        // script, but clear it defensively so content can never stay hidden.
        document.documentElement.classList.remove("gsap-preload");
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isMobile = window.matchMedia("(max-width: 1023px)").matches;
        // Reveal only what starts below the first fold. Anything already in the
        // initial viewport (e.g. an early section on tall monitors) would otherwise
        // flash 1 -> 0 -> 1 when ScrollTrigger fires on creation right after
        // hydration.
        const isInInitialViewport = (el: Element) =>
          el.getBoundingClientRect().top < window.innerHeight * 0.96;

        // Immediate above-the-fold Hero editorial entrance
        const heroBadge = root.querySelector<HTMLElement>(
          '[data-gsap="hero-badge"]',
        );
        const heroLines = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="hero-line"]',
          root,
        );
        const heroSubtitle = root.querySelector<HTMLElement>(
          '[data-gsap="hero-subtitle"]',
        );
        const heroCtas = root.querySelector<HTMLElement>(
          '[data-gsap="hero-ctas"]',
        );
        const heroHours = root.querySelector<HTMLElement>(
          '[data-gsap="hero-hours"]',
        );
        const heroPortraits = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="hero-portrait"]',
          root,
        );

        const heroCascadeTargets = [
          heroBadge,
          heroSubtitle,
          heroCtas,
          heroHours,
        ].filter((el): el is HTMLElement => el !== null);

        if (
          heroCascadeTargets.length > 0 ||
          heroLines.length > 0 ||
          heroPortraits.length > 0
        ) {
          // 1. Pin the starting state with GSAP while the CSS guard still holds,
          //    so no frame can paint the SSR content and then hide it.
          gsap.set(heroCascadeTargets, { opacity: 0, y: 14 });
          gsap.set(heroLines, { yPercent: 105, opacity: 0 });
          if (heroPortraits.length > 0) {
            gsap.set(heroPortraits, { opacity: 0, y: 14, scale: 1.02 });
          }

          // 2. Release the CSS guard in the same tick: CSS and GSAP hand over
          //    with zero frames of visible flash.
          document.documentElement.classList.remove("gsap-preload");

          // 3. Animate to the final state (no `.from()`): masked headline lines
          //    rise out of their overflow-hidden wrappers while the portrait
          //    settles into place as one composition. Pause behind the intro
          //    curtain until it begins lifting.
          const shouldStartPaused = introActiveRef.current;
          const tl = gsap.timeline({
            paused: shouldStartPaused,
            defaults: { ease: EDITORIAL_EASE },
          });
          heroTimelineRef.current = tl;
          heroPlayedRef.current = !shouldStartPaused;

          if (heroBadge) {
            tl.to(
              heroBadge,
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                clearProps: "transform,opacity",
              },
              0,
            );
          }

          if (heroLines.length > 0) {
            tl.to(
              heroLines,
              {
                y: 0,
                yPercent: 0,
                opacity: 1,
                stagger: 0.09,
                duration: 0.85,
                clearProps: "transform,opacity",
              },
              0.04,
            );
          }

          if (heroPortraits.length > 0) {
            tl.to(
              heroPortraits,
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.9,
                clearProps: "transform,opacity,scale",
              },
              0.06,
            );
          }

          if (heroSubtitle) {
            tl.to(
              heroSubtitle,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0.34,
            );
          }

          if (heroCtas) {
            tl.to(
              heroCtas,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0.42,
            );
          }

          if (heroHours) {
            tl.to(
              heroHours,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0.5,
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
                duration: isMobile ? 0.5 : 0.75,
                ease: EDITORIAL_EASE,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                  fastScrollEnd: true,
                },
              },
            );
          });

        // Masked section headlines: the inner span rises out of its clip box.
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="mask-reveal"]', root)
          .forEach((el) => {
            if (isInInitialViewport(el)) {
              return;
            }
            gsap.from(el, {
              yPercent: 105,
              duration: isMobile ? 0.55 : 0.8,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
                fastScrollEnd: true,
              },
            });
          });

        // Thin rules that draw themselves in from the left.
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="draw-line"]', root)
          .forEach((el) => {
            if (isInInitialViewport(el)) {
              return;
            }
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: isMobile ? 0.5 : 0.75,
                ease: EDITORIAL_EASE,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  once: true,
                  fastScrollEnd: true,
                },
              },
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
              y: isMobile ? 10 : 14,
              opacity: 0,
              duration: isMobile ? 0.4 : 0.55,
              ease: EDITORIAL_EASE,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
                fastScrollEnd: true,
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
              group,
            );
            if (items.length === 0) {
              return;
            }

            gsap.from(items, {
              y: isMobile ? 12 : 16,
              opacity: 0,
              duration: isMobile ? 0.42 : 0.55,
              stagger: isMobile ? 0.035 : 0.05,
              ease: EDITORIAL_EASE,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
                fastScrollEnd: true,
              },
            });
          });

        // Coverage map: the province outline draws itself, then the graticule
        // and the fill fade in. Elements keep their final state by default, so
        // reduced motion (or a skipped trigger) never leaves the map invisible.
        const coverageSection = root.querySelector<HTMLElement>("#cobertura");
        const mapTrigger = coverageSection ?? root;

        if (!isInInitialViewport(mapTrigger)) {
          const mapOutline = root.querySelector<SVGPathElement>(
            '[data-gsap="map-draw"]',
          );
          if (mapOutline) {
            gsap.fromTo(
              mapOutline,
              { strokeDashoffset: 100 },
              {
                strokeDashoffset: 0,
                duration: 1.5,
                ease: "power2.inOut",
                scrollTrigger: {
                  trigger: mapTrigger,
                  start: "top 78%",
                  once: true,
                  fastScrollEnd: true,
                },
              },
            );
          }

          const mapFill = gsap.utils.toArray<SVGPathElement>(
            '[data-gsap="map-fill"]',
            root,
          );
          if (mapFill.length > 0) {
            gsap.from(mapFill, {
              opacity: 0.25,
              duration: 1.2,
              ease: EDITORIAL_EASE,
              scrollTrigger: {
                trigger: mapTrigger,
                start: "top 78%",
                once: true,
                fastScrollEnd: true,
              },
            });
          }

          const mapGrid = gsap.utils.toArray<SVGGElement>(
            '[data-gsap="map-grid"]',
            root,
          );
          if (mapGrid.length > 0) {
            gsap.from(mapGrid, {
              opacity: 0,
              duration: 1,
              delay: 0.2,
              ease: EDITORIAL_EASE,
              scrollTrigger: {
                trigger: mapTrigger,
                start: "top 78%",
                once: true,
                fastScrollEnd: true,
              },
            });
          }
        }

        // Footer editorial headline
        gsap.utils
          .toArray<HTMLElement>('[data-gsap="footer-headline"]', root)
          .forEach((el) => {
            if (isInInitialViewport(el)) {
              return;
            }
            gsap.from(el, {
              y: isMobile ? 18 : 32,
              opacity: 0,
              duration: isMobile ? 0.5 : 0.8,
              ease: EDITORIAL_EASE,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
                fastScrollEnd: true,
              },
            });
          });

        // If the motion preference flips mid-session (or the component unmounts)
        // never leave the Hero stuck on the hidden start state.
        return () => {
          heroTimelineRef.current = null;
          heroPlayedRef.current = false;
          document.documentElement.classList.remove("gsap-preload");
          gsap.set(
            [
              ...heroCascadeTargets,
              ...heroLines,
              ...heroPortraits,
            ],
            { clearProps: "transform,opacity,scale" },
          );
        };
      });

      // Subtle desktop-only scrubbed Hero parallax
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
        () => {
          const heroSection = root.querySelector<HTMLElement>("#inicio");
          const heroTexture = root.querySelector<HTMLElement>(
            '[data-gsap="hero-texture-parallax"]',
          );
          const heroPortraitParallax = root.querySelector<HTMLElement>(
            '[data-gsap="hero-portrait-parallax"]',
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
              },
            );
          }

          // Keep the torso anchored at the section foot while it climbs in front
          // of the top bar: a tiny downward drift avoids a gap under the cut-out.
          if (heroPortraitParallax) {
            gsap.fromTo(
              heroPortraitParallax,
              { yPercent: 0 },
              {
                yPercent: 3,
                ease: "none",
                scrollTrigger: {
                  trigger: heroSection ?? heroPortraitParallax,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }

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
                },
              );
            });
        },
      );

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  useEffect(() => {
    let isMounted = true;
    let lastWidth = window.innerWidth;
    let resizeTimeoutId: number | null = null;
    let layoutTimeoutId: number | null = null;
    let idleTimeoutId: number | null = null;
    let idleId: number | null = null;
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

    const scheduleIdleRefresh = () => {
      if (!isMounted) {
        return;
      }
      const win = window as IdleCapableWindow;
      if (typeof win.requestIdleCallback === "function") {
        if (idleId !== null && typeof win.cancelIdleCallback === "function") {
          win.cancelIdleCallback(idleId);
        }
        idleId = win.requestIdleCallback(
          () => {
            idleId = null;
            if (isMounted) {
              ScrollTrigger.refresh();
            }
          },
          { timeout: 200 },
        );
        return;
      }

      if (idleTimeoutId !== null) {
        window.clearTimeout(idleTimeoutId);
      }
      idleTimeoutId = window.setTimeout(() => {
        idleTimeoutId = null;
        if (isMounted) {
          ScrollTrigger.refresh();
        }
      }, 80);
    };

    const handleResize = () => {
      const nextWidth = window.innerWidth;
      if (Math.abs(nextWidth - lastWidth) <= 2) {
        return;
      }
      lastWidth = nextWidth;

      if (resizeTimeoutId !== null) {
        window.clearTimeout(resizeTimeoutId);
      }
      resizeTimeoutId = window.setTimeout(() => {
        resizeTimeoutId = null;
        scheduleRefresh();
      }, 150);
    };

    const handleLayoutChange = () => {
      if (layoutTimeoutId !== null) {
        window.clearTimeout(layoutTimeoutId);
      }
      layoutTimeoutId = window.setTimeout(() => {
        layoutTimeoutId = null;
        if (!isMounted) {
          return;
        }
        const allTriggersCompleted = ScrollTrigger.getAll().every(
          (st) => st.progress >= 1,
        );
        if (allTriggersCompleted) {
          return;
        }
        scheduleIdleRefresh();
      }, 180);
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
      if (layoutTimeoutId !== null) {
        window.clearTimeout(layoutTimeoutId);
      }
      if (idleTimeoutId !== null) {
        window.clearTimeout(idleTimeoutId);
      }
      const win = window as IdleCapableWindow;
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
