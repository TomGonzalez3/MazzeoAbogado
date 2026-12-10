"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText, MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const SHOW_AFTER_PX = 320;

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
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

  const enterFrom = prefersReducedMotion
    ? false
    : { opacity: 0, y: 16, scale: 0.96 };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="mobile-action-bar"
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
          className="fixed inset-x-4 bottom-3 z-40 grid grid-cols-2 gap-1.5 rounded-full border border-gold-500/35 bg-navy-950/95 p-1.5 shadow-2xl backdrop-blur-md sm:hidden"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar por WhatsApp al Dr. Mazzeo"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-3 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-200 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-50/20 px-3 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:border-gold-500/60 hover:text-gold-200 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
          >
            <FileText className="size-4 text-gold-500" aria-hidden="true" />
            Formulario
          </a>
        </motion.div>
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
          className="group fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-full border border-gold-500/40 bg-navy-900 px-5 py-3 text-ivory-50 shadow-xl transition-colors hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none sm:inline-flex"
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
          <span className="text-sm font-medium tracking-wide">WhatsApp</span>
          <ArrowUpRight
            className="size-4 text-gold-200 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
