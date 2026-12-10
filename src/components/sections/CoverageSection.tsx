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
      className="scroll-mt-20 bg-ivory-50 pt-4 pb-10 lg:pt-8 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          data-gsap="reveal-up"
          className="grid grid-cols-1 items-center gap-5 rounded-[24px] border border-gold-500/15 bg-navy-900 p-4 text-ivory-50 sm:gap-6 sm:rounded-[28px] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:rounded-[32px] lg:p-14 xl:p-16"
        >
          <div className="order-2 flex flex-col items-center lg:order-1 lg:col-span-6 xl:col-span-7">
            <BuenosAiresMap
              activeZone={activeZone}
              onSelectZone={setActiveZone}
              className="h-auto w-full max-w-[200px] min-[360px]:max-w-[238px] sm:max-w-[500px] lg:max-w-none"
            />

            <p className="mt-3 hidden flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-center lg:mt-5 lg:flex">
              <span className="font-serif text-lg leading-none text-ivory-50">
                {active.name}
              </span>
              <span className="text-[10px] font-medium tracking-[0.18em] text-gold-200/70 uppercase">
                {active.regionLabel}
              </span>
            </p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 xl:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-gold-200/80 uppercase">
              COBERTURA TERRITORIAL
            </p>

            <div className="mt-3 overflow-hidden pb-[0.08em] sm:mt-5">
              <h2
                id="coverage-heading"
                data-gsap="mask-reveal"
                className="font-serif text-[1.7rem] leading-[1.04] font-normal tracking-[-0.015em] text-ivory-50 text-balance min-[360px]:text-[1.8rem] sm:text-4xl lg:text-[3rem]"
              >
                Atención en CABA y{" "}
                <span className="italic text-gold-500">
                  Provincia de Buenos Aires
                </span>
              </h2>
            </div>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ivory-100/80 sm:mt-5 sm:text-base">
              <span className="lg:hidden">
                Consulta presencial o por videollamada en CABA y los
                departamentos judiciales de la Provincia, con seguimiento por
                WhatsApp.
              </span>
              <span className="hidden lg:inline">
                Trabajo en la Ciudad Autónoma de Buenos Aires y en los
                departamentos judiciales de la Provincia. La consulta puede ser
                presencial o por videollamada, y el seguimiento del expediente
                se hace por WhatsApp: no necesitás viajar para estar al tanto
                de tu caso.
              </span>
            </p>

            <ul className="mt-5 grid grid-cols-2 gap-2 sm:gap-3 lg:mt-8 lg:block lg:space-y-1">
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
                        "group flex min-h-11 w-full flex-col items-start justify-center gap-0.5 rounded-xl border px-2.5 py-2 text-left transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none lg:min-h-0 lg:flex-row lg:items-start lg:justify-between lg:gap-3 lg:rounded-none lg:border-0 lg:border-l lg:py-3 lg:pl-4",
                        isActive
                          ? "border-gold-500/70 bg-gold-500/10 lg:border-gold-500 lg:bg-transparent"
                          : "border-ivory-50/10 bg-ivory-50/[0.03] hover:border-gold-500/40 lg:border-ivory-50/15 lg:bg-transparent lg:hover:border-gold-500/50",
                      )}
                    >
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block font-serif text-base leading-tight transition-colors duration-300 sm:text-lg",
                            isActive
                              ? "text-ivory-50"
                              : "text-ivory-100/80 group-hover:text-ivory-50",
                          )}
                        >
                          {zone.name}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 line-clamp-2 block text-[10.5px] leading-snug font-medium tracking-[0.1em] uppercase transition-colors duration-300 lg:mt-1 lg:text-[11px] lg:tracking-[0.12em]",
                            isActive
                              ? "text-gold-200/90"
                              : "text-ivory-200/60 group-hover:text-ivory-200/80",
                          )}
                        >
                          {zone.regionLabel}
                        </span>
                      </span>

                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          "mt-1.5 hidden size-3.5 shrink-0 transition-opacity duration-300 lg:block",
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
              className="mt-3 border-t border-ivory-50/10 pt-3 text-sm leading-relaxed text-ivory-100/80 lg:mt-5 lg:min-h-[3.25rem] lg:pt-4 lg:text-[15px]"
            >
              {active.detail}
            </p>

            <a
              href={buildWhatsAppUrl(
                siteConfig.hero.primaryWhatsappPrefill,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-full bg-gold-500 py-2 pr-2 pl-6 text-sm font-medium text-navy-950 transition-colors duration-300 hover:bg-gold-600 hover:text-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none sm:w-auto sm:justify-start lg:mt-7"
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
