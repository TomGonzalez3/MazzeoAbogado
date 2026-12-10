"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import {
  BuenosAiresMap,
  CABA_ZONE,
  COVERAGE_ZONES,
  type ZoneId,
} from "@/components/brand/BuenosAiresMap";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function CoverageSection() {
  const [activeZone, setActiveZone] = useState<ZoneId>("caba");
  const active =
    COVERAGE_ZONES.find((zone) => zone.id === activeZone) ?? CABA_ZONE;

  return (
    <section
      id="cobertura"
      aria-labelledby="coverage-heading"
      className="scroll-mt-20 bg-ivory-50 pt-6 pb-16 lg:pt-8 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          data-gsap="reveal-up"
          className="grid grid-cols-1 items-center gap-8 rounded-[32px] border border-gold-500/15 bg-navy-900 p-7 text-ivory-50 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14 xl:p-16"
        >
          <div className="flex flex-col items-center lg:col-span-6 xl:col-span-7">
            <BuenosAiresMap
              activeZone={activeZone}
              onSelectZone={setActiveZone}
              className="h-auto w-full max-w-[440px] sm:max-w-[500px] lg:max-w-none"
            />

            <p className="mt-5 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-center">
              <span className="font-serif text-lg leading-none text-ivory-50">
                {active.name}
              </span>
              <span className="text-[10px] font-medium tracking-[0.18em] text-gold-200/70 uppercase">
                {active.regionLabel}
              </span>
            </p>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-gold-200/80 uppercase">
              COBERTURA TERRITORIAL
            </p>

            <div className="mt-5 overflow-hidden pb-[0.08em]">
              <h2
                id="coverage-heading"
                data-gsap="mask-reveal"
                className="font-serif text-3xl leading-[1.04] font-normal tracking-[-0.015em] text-ivory-50 text-balance sm:text-4xl lg:text-[3rem]"
              >
                Atención en CABA y{" "}
                <span className="italic text-gold-500">
                  Provincia de Buenos Aires
                </span>
              </h2>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-100/75">
              Trabajo en la Ciudad Autónoma de Buenos Aires y en los
              departamentos judiciales de la Provincia. La consulta puede ser
              presencial o por videollamada, y el seguimiento del expediente se
              hace por WhatsApp: no necesitás viajar para estar al tanto de tu
              caso.
            </p>

            <ul className="mt-8 space-y-1">
              {COVERAGE_ZONES.map((zone) => {
                const isActive = zone.id === activeZone;

                return (
                  <li key={zone.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onMouseEnter={() => setActiveZone(zone.id)}
                      onFocus={() => setActiveZone(zone.id)}
                      onClick={() => setActiveZone(zone.id)}
                      className={cn(
                        "group flex w-full items-start justify-between gap-3 border-l py-3 pl-4 text-left transition-colors duration-300 focus-visible:outline-none",
                        isActive
                          ? "border-gold-500"
                          : "border-ivory-50/15 hover:border-gold-500/50",
                      )}
                    >
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block font-serif text-lg leading-tight transition-colors duration-300",
                            isActive
                              ? "text-ivory-50"
                              : "text-ivory-100/65 group-hover:text-ivory-50",
                          )}
                        >
                          {zone.name}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block text-[10px] font-medium tracking-[0.16em] uppercase transition-colors duration-300",
                            isActive
                              ? "text-gold-200/85"
                              : "text-ivory-200/40 group-hover:text-ivory-200/70",
                          )}
                        >
                          {zone.regionLabel}
                        </span>
                      </span>

                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          "mt-1.5 size-3.5 shrink-0 transition-opacity duration-300",
                          isActive
                            ? "text-gold-500 opacity-100"
                            : "text-ivory-200/40 opacity-0 group-hover:opacity-100",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            <p
              aria-live="polite"
              className="mt-5 min-h-[3.25rem] border-t border-ivory-50/10 pt-4 text-sm leading-relaxed text-ivory-100/70"
            >
              {active.detail}
            </p>

            <a
              href={buildWhatsAppUrl(
                siteConfig.hero.primaryWhatsappPrefill,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-gold-500 py-2 pr-2 pl-6 text-sm font-medium text-navy-950 transition-colors duration-300 hover:bg-gold-600 hover:text-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
            >
              Consultar por WhatsApp
              <span className="flex size-9 items-center justify-center rounded-full bg-ivory-50 text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
