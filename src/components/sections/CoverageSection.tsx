"use client";

import { ArrowRight } from "lucide-react";

import { BuenosAiresMap } from "@/components/brand/BuenosAiresMap";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const COVERAGE_POINTS = [
  "Ciudad Autónoma de Buenos Aires",
  "Conurbano e interior de Provincia de Buenos Aires",
  "Seguimiento directo por WhatsApp y videollamada",
] as const;

export function CoverageSection() {
  return (
    <section
      id="cobertura"
      aria-labelledby="coverage-heading"
      className="scroll-mt-20 bg-ivory-50 pt-6 pb-16 lg:pt-8 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          data-gsap="reveal-up"
          className="grid grid-cols-1 items-center gap-10 rounded-[32px] border border-gold-500/15 bg-navy-900 p-8 text-ivory-50 sm:p-12 lg:grid-cols-12 lg:p-16"
        >
          <div className="flex justify-center lg:col-span-5">
            <BuenosAiresMap className="h-auto w-full max-w-[340px] lg:max-w-[380px]" />
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.24em] text-gold-200/80 uppercase">
              Cobertura territorial
            </p>

            <h2
              id="coverage-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-normal tracking-[-0.015em] text-ivory-50 text-balance sm:text-4xl lg:text-[3rem]"
            >
              Atención en CABA y{" "}
              <span className="italic text-gold-500">
                Provincia de Buenos Aires
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-100/75">
              Trabajo en la Ciudad Autónoma de Buenos Aires y en los
              departamentos judiciales de la Provincia. La consulta puede ser
              presencial o por videollamada, y el seguimiento del expediente se
              hace por WhatsApp: no necesitás viajar para estar al tanto de tu
              caso.
            </p>

            <ul className="mt-8 grid gap-4 border-t border-ivory-50/10 pt-7">
              {COVERAGE_POINTS.map((point) => (
                <li
                  key={point}
                  className="border-l border-gold-500/45 pl-4 text-sm leading-relaxed text-ivory-100/85"
                >
                  {point}
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(
                siteConfig.hero.primaryWhatsappPrefill,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gold-500 py-2 pr-2 pl-6 text-sm font-medium text-navy-950 transition-colors duration-300 hover:bg-gold-600 hover:text-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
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
