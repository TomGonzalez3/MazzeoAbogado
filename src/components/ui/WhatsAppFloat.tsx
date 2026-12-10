"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const SHOW_AFTER_PX = 420;

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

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

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          key="whatsapp-float"
          href={buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar por WhatsApp al Dr. Mazzeo"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 16, scale: 0.96 }
          }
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
          className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-900 px-3.5 py-3 text-ivory-50 shadow-xl transition-colors hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none sm:right-6 sm:bottom-6 sm:gap-2.5 sm:px-5"
        >
          <span className="relative flex size-7 items-center justify-center rounded-full bg-emerald-500/15">
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-emerald-400"
            />
            <MessageCircle
              className="size-4 text-gold-200"
              aria-hidden="true"
            />
          </span>
          <span className="hidden text-sm font-medium tracking-wide sm:inline">
            WhatsApp
          </span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
