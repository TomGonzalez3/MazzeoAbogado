"use client";

import {
  ArrowUpRight,
  Briefcase,
  Car,
  HardHat,
  MessageCircle,
  ScrollText,
} from "lucide-react";

import {
  buildWhatsAppUrl,
  siteConfig,
  type PracticeArea,
  type PracticeAreaId,
} from "@/data/site-config";

const practiceAreaIcons = {
  car: Car,
  "hard-hat": HardHat,
  briefcase: Briefcase,
  "scroll-text": ScrollText,
} satisfies Record<PracticeArea["iconName"], unknown>;

function AreaIcon({
  iconName,
  className,
}: {
  iconName: PracticeArea["iconName"];
  className?: string;
}) {
  const Icon = practiceAreaIcons[iconName];

  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}

export function PracticeAreasSection({
  onSelectArea,
}: {
  onSelectArea?: (areaId: PracticeAreaId) => void;
}) {
  const areas = siteConfig.practiceAreas;

  function handleSelectArea(areaId: PracticeAreaId) {
    onSelectArea?.(areaId);
    if (typeof window === "undefined") return;

    const target = document.getElementById("contacto");
    if (!target) return;

    if (
      document.documentElement.classList.contains("lenis") ||
      document.documentElement.classList.contains("lenis-active")
    ) {
      const tempLink = document.createElement("a");
      tempLink.href = "#contacto";
      tempLink.style.display = "none";
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="scroll-mt-16 bg-ivory-100 py-6 sm:scroll-mt-[72px] sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div data-gsap="reveal-up" className="max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              data-gsap="gold-line"
              className="h-px w-8 bg-gold-500"
            />
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-700 uppercase">
              Áreas de práctica
            </p>
          </div>
          <h2
            id="areas-heading"
            className="mt-3 font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-navy-900 text-balance sm:text-4xl lg:text-[2.85rem]"
          >
            ¿En qué te puedo ayudar?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-600 lg:text-[1.0625rem]">
            Elegí la situación que más se parezca a la tuya y contame qué pasó.
          </p>
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-4 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
        >
          {areas.map((area) => (
            <button
              key={area.id}
              type="button"
              data-gsap="stagger-item"
              onClick={() => handleSelectArea(area.id)}
              className="group flex h-full flex-col rounded-2xl border border-ivory-200 bg-white p-3 sm:p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/50 hover:shadow-[0_18px_40px_-28px_rgba(12,26,43,0.45)] focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100 focus-visible:outline-none sm:p-5"
            >
              <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-700 uppercase">
                <AreaIcon
                  iconName={area.iconName}
                  className="h-4 w-4 text-gold-600 transition-colors duration-300 group-hover:text-gold-500"
                />
                {area.shortTitle}
              </span>

              <span className="mt-2.5 font-serif text-xl leading-[1.12] font-semibold text-navy-900 sm:text-[1.35rem]">
                {area.situationTitle}
              </span>

              <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-600 sm:text-[0.95rem]">
                {area.shortSummary}
              </span>

              <span className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                Consultar
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-gold-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-ivory-200 pt-3 sm:mt-7 sm:pt-5 text-sm text-ink-600 sm:text-[0.95rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-semibold text-navy-900">¿Otra situación?</span>{" "}
            Escribime y vemos cómo encararla.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-1.5 font-semibold text-navy-900 transition-colors hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
            >
              Ir al formulario
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 text-gold-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-gold-500/60 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
            >
              <MessageCircle
                aria-hidden="true"
                strokeWidth={1.8}
                className="h-3.5 w-3.5 text-gold-600"
              />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
