"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Áreas", href: "#areas" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Preguntas", href: "#preguntas" },
] as const;

const OBSERVED_SECTION_IDS = [
  "inicio",
  "areas",
  "sobre-mi",
  "preguntas",
  "contacto",
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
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
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8 lg:px-10">
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 sm:gap-3"
          aria-label={`${siteConfig.brand.fullTitle} — Volver al inicio`}
        >
          <MazzeoMonogram
            size={34}
            variant="emblem"
            className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="flex flex-col">
            <span className="font-serif text-lg leading-none font-semibold tracking-[0.14em] text-navy-900 sm:text-xl">
              {siteConfig.brand.shortName}
            </span>
            <span className="mt-1 text-[0.68rem] leading-none font-semibold tracking-[0.26em] text-gold-700 uppercase sm:text-xs">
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
                  "group relative py-1 text-[0.95rem] font-medium transition-colors duration-200 hover:text-navy-900 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory-50 focus-visible:outline-none lg:text-base",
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
              "group inline-flex items-center gap-2.5 rounded-full bg-navy-900 py-1.5 pr-1.5 pl-5 text-sm font-medium text-ivory-50 shadow-sm transition-all duration-200 hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none lg:text-[0.95rem]",
              isContactActive && "ring-2 ring-gold-500/70 ring-offset-2 ring-offset-ivory-50",
            )}
          >
            <span>Consultar</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <a
          href={buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-gold-500 py-2 pr-2 pl-4 text-sm font-semibold text-navy-950 shadow-sm transition-colors duration-200 hover:bg-gold-600 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none md:hidden"
        >
          <span>WhatsApp</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-950 text-gold-500">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </header>
  );
}
