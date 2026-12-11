"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Áreas", href: "#areas" },
  ...(siteConfig.sections.coverage
    ? [{ label: "Cobertura", href: "#cobertura" }]
    : []),
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
] as const;

const OBSERVED_SECTION_IDS = [
  "inicio",
  "sobre-mi",
  "areas",
  ...(siteConfig.sections.coverage ? (["cobertura"] as const) : []),
  "preguntas",
  "contacto",
] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("inicio");

  useEffect(() => {
    let frameId = 0;

    const updateActiveSection = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        if (window.innerWidth < 1024) {
          return;
        }
        const activationPoint = window.innerHeight * 0.45;
        let currentSection = "inicio";

        for (const id of OBSERVED_SECTION_IDS) {
          const section = document.getElementById(id);
          if (!section) continue;

          if (section.getBoundingClientRect().top <= activationPoint) {
            currentSection = id;
          } else {
            break;
          }
        }

        setActiveSection((previous) =>
          previous === currentSection ? previous : currentSection,
        );
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-30 h-[68px] w-full border-b border-gold-500/15 bg-navy-950/98 lg:bg-navy-950/92 lg:backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-7 lg:gap-10">
          <a
            href="#inicio"
            className="group flex min-h-11 items-center gap-2.5 rounded-sm py-1 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
            aria-label={`${siteConfig.brand.fullTitle} — Volver al inicio`}
          >
            <MazzeoMonogram
              size={22}
              variant="mark"
              className="shrink-0 text-gold-500"
            />
            <span className="font-serif text-2xl leading-none font-normal tracking-[0.04em] text-ivory-50">
              Mazzeo
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative py-1 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950 focus-visible:outline-none",
                    isActive
                      ? "text-ivory-50"
                      : "text-ivory-100/80 hover:text-gold-200",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-1 h-px origin-left bg-gold-500 transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>
        </div>

        {/* From lg up the right side stays clear so the cut-out portrait (z-40)
            can travel in front of this bar (z-30) while scrolling. */}
        <div className="flex items-center lg:hidden">
          <a
            href="#contacto"
            aria-current={activeSection === "contacto" ? "true" : undefined}
            className="group inline-flex min-h-11 touch-manipulation items-center gap-2.5 rounded-full border border-gold-500/70 bg-navy-850/95 py-1.5 pr-1.5 pl-4 text-[12px] font-semibold tracking-[0.12em] text-ivory-50 uppercase shadow-[0_6px_18px_rgba(6,16,30,0.35)] transition-colors duration-200 hover:border-gold-200 hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
          >
            Consultar
            <span className="flex size-8 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight
                className="size-3.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
