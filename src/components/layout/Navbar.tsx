"use client";

import { useEffect, useState } from "react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Áreas", href: "#areas" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
] as const;

const OBSERVED_SECTION_IDS = [
  "inicio",
  "sobre-mi",
  "areas",
  "proceso",
  "cobertura",
  "preguntas",
  "contacto",
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
        scrolled
          ? "border-b border-ivory-200/80 bg-ivory-50/92 shadow-[0_8px_30px_rgba(8,20,38,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-500 sm:px-8 lg:px-10",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 rounded-sm py-1 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent focus-visible:outline-none"
          aria-label={`${siteConfig.brand.fullTitle} — Volver al inicio`}
        >
          <MazzeoMonogram
            size={24}
            variant="mark"
            className={cn(
              "shrink-0 transition-colors duration-500",
              scrolled ? "text-navy-900" : "text-gold-500",
            )}
          />
          <span
            className={cn(
              "font-serif text-2xl leading-none font-normal tracking-[0.04em] transition-colors duration-500",
              scrolled ? "text-navy-900" : "text-ivory-50",
            )}
          >
            Mazzeo
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className={cn(
            "items-center gap-7 lg:gap-9",
            // On the transparent hero the links only fit over the light half of
            // the split composition from 1280px up; once the bar is solid they
            // can appear earlier.
            scrolled ? "hidden lg:flex" : "hidden xl:flex",
          )}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative py-1 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-4 focus-visible:outline-none",
                  scrolled
                    ? "text-ink-900/75 hover:text-gold-700"
                    : "text-ink-900/80 hover:text-gold-700",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-1 h-px origin-left bg-gold-500 transition-transform duration-300 group-hover:scale-x-100",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div
          className={cn(
            "items-center gap-3",
            scrolled ? "flex" : "flex xl:hidden",
          )}
        >
          <a
            href="#contacto"
            aria-current={activeSection === "contacto" ? "true" : undefined}
            className={cn(
              "inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-500 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none",
              scrolled
                ? "bg-navy-900 text-ivory-50 hover:bg-navy-800"
                : "bg-gold-500 text-navy-950 hover:bg-gold-600 hover:text-ivory-50",
            )}
          >
            Consultar
          </a>
        </div>
      </div>
    </header>
  );
}
