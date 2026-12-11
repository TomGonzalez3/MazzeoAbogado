"use client";

import { useEffect, useRef } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import {
  buildWhatsAppUrl,
  siteConfig,
  type PracticeAreaId,
} from "@/data/site-config";
import { dispatchLayoutChange } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function PracticeAreasSection({
  onSelectArea,
}: {
  onSelectArea?: (areaId: PracticeAreaId) => void;
}) {
  const areas = siteConfig.practiceAreas;
  const layoutTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (layoutTimerRef.current !== null) {
        window.clearTimeout(layoutTimerRef.current);
      }
    };
  }, []);

  function handleAccordionChange() {
    if (layoutTimerRef.current !== null) {
      window.clearTimeout(layoutTimerRef.current);
    }
    layoutTimerRef.current = window.setTimeout(() => {
      layoutTimerRef.current = null;
      dispatchLayoutChange();
    }, 260);
  }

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
      className="scroll-mt-20 bg-ivory-50 py-10 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div data-gsap="reveal-up" className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-gold-700 uppercase">
            Especialidades
          </p>
          <div className="mt-4 overflow-hidden pb-[0.08em]">
            <h2
              id="areas-heading"
              data-gsap="mask-reveal"
              className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-navy-900 text-balance sm:text-5xl lg:text-[3.8rem]"
            >
              Áreas de <span className="italic text-gold-500">práctica</span>
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-ink-600 sm:mt-5 sm:text-base">
            Elegí la situación que más se parezca a la tuya y contame qué pasó.
            Cada caso se evalúa con la documentación a la vista.
          </p>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          onValueChange={handleAccordionChange}
          data-gsap="stagger-group"
          className="mt-6 lg:mt-16"
        >
          {areas.map((area, index) => (
            <Accordion.Item
              key={area.id}
              value={area.id}
              data-gsap="stagger-item"
              className={cn(
                "relative border-b border-navy-900/12",
                index === 0 && "border-t border-navy-900/12",
              )}
            >
              <span
                aria-hidden="true"
                data-gsap="draw-line"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-gold-500/30"
              />

              <Accordion.Header>
                <Accordion.Trigger className="group relative grid w-full touch-manipulation grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 px-2 py-4 text-left transition-colors duration-200 hover:bg-ivory-100/70 focus-visible:bg-ivory-100/70 focus-visible:outline-none sm:gap-x-6 sm:px-4 sm:py-9">
                  <span className="mt-2 font-serif text-sm leading-none text-gold-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0">
                    <span className="block font-serif text-2xl leading-[1.1] font-normal text-navy-900 transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl lg:text-[2.1rem]">
                      {area.title}
                    </span>
                    <span className="mt-1.5 hidden max-w-2xl text-[13px] leading-snug text-ink-600 line-clamp-2 sm:mt-2 sm:block sm:text-sm sm:leading-relaxed lg:text-[0.95rem]">
                      {area.summary}
                    </span>
                  </span>

                  <span className="mt-1 flex size-8 items-center justify-center sm:size-9">
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className="size-5 text-navy-900/45 transition-transform duration-300 ease-out group-hover:rotate-45 group-hover:text-gold-600 group-data-[state=open]:rotate-45 group-data-[state=open]:text-gold-600"
                    />
                  </span>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[faq-accordion-up_180ms_ease-out] data-[state=open]:animate-[faq-accordion-down_220ms_ease-out] motion-reduce:animate-none">
                <div className="px-2 pb-6 sm:px-4 sm:pb-10">
                  <ul className="grid gap-x-8 gap-y-3 border-t border-navy-900/10 pt-6 sm:grid-cols-2">
                    {area.situations.map((situation) => (
                      <li
                        key={situation}
                        className="border-l border-gold-500/40 pl-3.5 text-sm leading-relaxed text-ink-600"
                      >
                        {situation}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(area.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 touch-manipulation items-center gap-2.5 rounded-full bg-navy-900 py-1.5 pr-1.5 pl-5 text-[12.5px] font-semibold tracking-[0.09em] text-ivory-50 uppercase transition-colors hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none"
                    >
                      Consultar por WhatsApp
                      <span className="flex size-8 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                        <MessageCircle
                          className="size-4"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleSelectArea(area.id)}
                      className="group inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-full border border-navy-900/15 px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.09em] text-navy-900 uppercase transition-colors hover:border-gold-500/60 hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 focus-visible:outline-none"
                    >
                      Completar formulario
                      <ArrowUpRight
                        className="size-4 text-gold-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
