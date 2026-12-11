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
    <header className="fixed inset-x-0 top-0 z-30 h-[68px] w-full bg-navy-950/98 lg:bg-navy-950/92 lg:backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gold-500"
      />
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-6 xl:px-10">
        <div className="flex items-center gap-4 xl:gap-7 min-[1440px]:gap-9!">
          <a
            href="#inicio"
            className="group flex min-h-11 items-center gap-2.5 rounded-sm py-1 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950 focus-visible:outline-none lg:gap-2 xl:gap-2.5"
            aria-label={`${siteConfig.brand.fullTitle} — Volver al inicio`}
          >
            <MazzeoMonogram
              size={36}
              variant="emblem"
              className="size-8 shrink-0 sm:size-9 lg:size-8 xl:size-9"
            />
            <span className="font-wordmark-boca text-[0.88rem] leading-none text-white sm:text-[1.02rem] lg:text-[0.86rem] xl:text-[1.02rem]">
              Mazzeo
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-3 lg:flex xl:gap-4 min-[1440px]:gap-6!"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative py-1 [font-family:var(--font-brand),var(--font-archivo),ui-sans-serif,system-ui,sans-serif] text-[9px] font-normal tracking-[0.04em] whitespace-nowrap uppercase transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] xl:text-[10.5px] xl:tracking-[0.09em] focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950 focus-visible:outline-none",
                    isActive
                      ? "text-white"
                      : "text-slate-200/85 hover:text-gold-200",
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
            className="group inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-[4px] border border-gold-500/80 bg-navy-900 px-3.5 py-2 text-[12px] font-semibold tracking-[0.1em] text-white uppercase transition-colors duration-200 hover:border-gold-500 hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
          >
            Consultar
            <ArrowUpRight
              className="size-3.5 text-gold-500"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
