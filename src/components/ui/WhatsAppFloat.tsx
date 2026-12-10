"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const SHOW_AFTER_PX = 420;

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [insideContact, setInsideContact] = useState(false);
  const [typing, setTyping] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.hero.primaryWhatsappPrefill,
  );

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Hide the mobile action when the contact form or the footer is on screen:
  // the section already offers every channel, so the floating button would only
  // cover fields and duplicate the visible actions.
  useEffect(() => {
    const contact = document.getElementById("contacto");
    const footer = document.querySelector("footer");

    if (!contact || typeof IntersectionObserver === "undefined") {
      return;
    }

    const intersecting = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersecting.set(entry.target, entry.isIntersecting);
        }
        setInsideContact(
          Array.from(intersecting.values()).some(Boolean),
        );
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0 },
    );

    observer.observe(contact);
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Keep the button out of the way while the on-screen keyboard is open.
  useEffect(() => {
    const viewport = window.visualViewport;

    const handleFocusIn = (event: Event) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select")
      ) {
        setTyping(true);
      }
    };
    const handleFocusOut = () => setTyping(false);
    const handleViewportResize = () => {
      if (!viewport) return;
      setKeyboardOpen(viewport.height < window.innerHeight - 160);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    viewport?.addEventListener("resize", handleViewportResize);
    handleViewportResize();

    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      viewport?.removeEventListener("resize", handleViewportResize);
    };
  }, []);

  const enterFrom = prefersReducedMotion
    ? false
    : { opacity: 0, y: 16, scale: 0.96 };

  const showMobileButton = visible && !insideContact && !typing && !keyboardOpen;

  return (
    <AnimatePresence>
      {showMobileButton ? (
        <motion.a
          key="mobile-whatsapp-button"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar por WhatsApp al Dr. Mazzeo"
          initial={enterFrom}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 16, scale: 0.96 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-40 flex size-14 items-center justify-center rounded-full border border-gold-200/40 bg-navy-950/95 text-gold-500 shadow-[0_16px_40px_rgba(6,16,30,0.35)] backdrop-blur-md transition-colors hover:bg-navy-900 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none sm:hidden"
        >
          <MessageCircle className="size-6" strokeWidth={1.7} aria-hidden="true" />
        </motion.a>
      ) : null}

      {visible ? (
        <motion.a
          key="desktop-whatsapp-float"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar por WhatsApp al Dr. Mazzeo"
          initial={enterFrom}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 16, scale: 0.96 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group fixed right-6 bottom-6 z-40 hidden items-center gap-3 rounded-full border border-gold-500/35 bg-navy-900 py-1.5 pr-5 pl-1.5 text-ivory-50 shadow-[0_16px_40px_rgba(6,16,30,0.24)] transition-colors hover:border-gold-500/60 hover:bg-navy-850 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none sm:inline-flex"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-gold-500 text-navy-950">
            <MessageCircle
              className="size-4"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
          <span className="text-sm font-medium tracking-wide">WhatsApp</span>
          <ArrowUpRight
            className="size-4 text-gold-200/80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
