"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Áreas", href: "#areas" },
  { label: "Cómo trabajo", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Preguntas", href: "#preguntas" },
] as const;

const OBSERVED_SECTION_IDS = [
  "inicio",
  "areas",
  "proceso",
  "sobre-mi",
  "preguntas",
  "contacto",
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    // A narrow band across the middle of the viewport decides which section is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.15, 0.4, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);
  const isContactActive = activeSection === "contacto";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-ivory-200 bg-ivory-50/95 shadow-[0_8px_30px_rgba(12,26,43,0.06)] backdrop-blur-md"
          : "border-ivory-200/70 bg-ivory-50/95 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-[74px] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex items-center gap-3 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50"
          aria-label={`${siteConfig.brand.fullTitle} — Volver al inicio`}
        >
          <MazzeoMonogram
            size={40}
            variant="emblem"
            className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="flex flex-col">
            <span className="font-serif text-[1.22rem] leading-none font-semibold tracking-[0.14em] text-navy-900">
              {siteConfig.brand.shortName}
            </span>
            <span className="mt-1 text-[0.65rem] leading-none font-semibold tracking-[0.26em] text-gold-700 uppercase">
              {siteConfig.brand.titleSuffix}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative py-1 text-sm font-medium transition-colors duration-200 hover:text-navy-900 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory-50 focus-visible:outline-none",
                  isActive ? "text-navy-900" : "text-ink-600",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-gold-500 transition-transform duration-200 group-hover:scale-x-100",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#contacto"
            aria-current={isContactActive ? "true" : undefined}
            className={cn(
              "group inline-flex items-center gap-2.5 rounded-full bg-navy-900 py-1.5 pr-1.5 pl-5 text-sm font-medium text-ivory-50 shadow-sm transition-all duration-200 hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none",
              isContactActive && "ring-2 ring-gold-500/70 ring-offset-2 ring-offset-ivory-50",
            )}
          >
            <span>Consultar</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200 bg-ivory-100/70 text-navy-900 transition-colors hover:border-gold-500/50 hover:bg-ivory-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="fixed inset-x-0 top-[74px] bottom-0 z-40 bg-navy-950/45 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              key="mobile-drawer"
              id="mobile-navigation"
              aria-label="Navegación móvil"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 border-b border-gold-500/20 bg-navy-900 text-ivory-50 shadow-[0_24px_50px_rgba(8,18,30,0.45)] md:hidden"
            >
              <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pt-5 pb-6 sm:px-8 lg:px-10">
                <ul className="flex flex-col divide-y divide-ivory-50/10">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.href.slice(1);

                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={closeMenu}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "flex items-center justify-between py-3.5 text-base font-medium transition-colors focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none",
                            isActive
                              ? "text-gold-200"
                              : "text-ivory-50 hover:text-gold-200",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rounded-full bg-gold-500 transition-opacity duration-200",
                                isActive ? "opacity-100" : "opacity-0",
                              )}
                            />
                            <span>{link.label}</span>
                          </span>
                          <ArrowRight
                            className="h-4 w-4 text-gold-500/80"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      siteConfig.hero.primaryWhatsappPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-between rounded-full bg-gold-500 py-2 pr-2 pl-5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
                  >
                    <span>{siteConfig.hero.primaryCta}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-950 text-gold-500">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>

                  <a
                    href="#contacto"
                    onClick={closeMenu}
                    aria-current={isContactActive ? "true" : undefined}
                    className={cn(
                      "inline-flex w-full items-center justify-between rounded-full border border-ivory-50/20 bg-ivory-50 py-2 pr-2 pl-5 text-sm font-semibold text-navy-900 transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none",
                      isContactActive && "ring-2 ring-gold-500",
                    )}
                  >
                    <span>Consultar</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </div>

                <p className="mt-5 border-t border-ivory-50/10 pt-4 text-xs tracking-wide text-ivory-200/75">
                  {siteConfig.brand.jurisdictionShort} ·{" "}
                  {siteConfig.brand.instagramHandle}
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
