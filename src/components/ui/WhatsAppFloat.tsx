"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const SHOW_AFTER_PX = 420;

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [insideContact, setInsideContact] = useState(false);
  const [typing, setTyping] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.hero.primaryWhatsappPrefill,
  );

  useEffect(() => {
    let frameId = 0;

    const updateVisible = () => {
      frameId = 0;
      const next = window.scrollY > SHOW_AFTER_PX;
      setVisible((previous) => (previous === next ? previous : next));
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateVisible);
    };

    updateVisible();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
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

  const showMobileButton = visible && !insideContact && !typing && !keyboardOpen;
  const showDesktopButton = visible;

  return (
    <>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp al Dr. Mazzeo"
        aria-hidden={!showMobileButton}
        tabIndex={showMobileButton ? 0 : -1}
        className={cn(
          "fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-40 flex size-14 touch-manipulation items-center justify-center rounded-full border border-gold-200/40 bg-navy-950 text-gold-500 shadow-[0_16px_40px_rgba(6,16,30,0.35)] transition-[opacity,transform] duration-200 ease-out hover:bg-navy-900 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none motion-reduce:transition-none sm:hidden",
          showMobileButton
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0",
        )}
      >
        <MessageCircle className="size-6" strokeWidth={1.7} aria-hidden="true" />
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp al Dr. Mazzeo"
        aria-hidden={!showDesktopButton}
        tabIndex={showDesktopButton ? 0 : -1}
        className={cn(
          "group fixed right-6 bottom-6 z-40 hidden touch-manipulation items-center gap-3 rounded-full border border-gold-500/35 bg-navy-900 py-1.5 pr-5 pl-1.5 text-ivory-50 shadow-[0_16px_40px_rgba(6,16,30,0.24)] transition-[opacity,transform,colors] duration-200 ease-out hover:border-gold-500/60 hover:bg-navy-850 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none motion-reduce:transition-none sm:inline-flex",
          showDesktopButton
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0",
        )}
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-gold-500 text-navy-950">
          <MessageCircle
            className="size-4"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </span>
        <span className="text-[12.5px] font-semibold tracking-[0.1em] uppercase">
          WhatsApp
        </span>
        <ArrowUpRight
          className="size-4 text-gold-200/80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </>
  );
}
