"use client";

import {
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Car,
  Check,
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
import { dispatchLayoutChange } from "@/lib/gsap";
import { cn } from "@/lib/utils";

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
  const [activeId, setActiveId] = useState<PracticeAreaId>(
    areas[0]?.id ?? "transito",
  );
  const activeArea = areas.find((area) => area.id === activeId) ?? areas[0];
  const mobileTabRefs = useRef(new Map<string, HTMLButtonElement>());
  const desktopTabRefs = useRef(new Map<string, HTMLButtonElement>());
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const timeoutId = window.setTimeout(dispatchLayoutChange, 340);
    return () => window.clearTimeout(timeoutId);
  }, [activeId]);

  function handleTabKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
    orientation: "horizontal" | "vertical",
    refs: RefObject<Map<string, HTMLButtonElement>>,
  ) {
    const previousKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";

    let nextIndex: number | null = null;

    if (event.key === previousKey) {
      nextIndex = (index - 1 + areas.length) % areas.length;
    } else if (event.key === nextKey) {
      nextIndex = (index + 1) % areas.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = areas.length - 1;
    }

    if (nextIndex === null) return;

    const nextArea = areas[nextIndex];
    if (!nextArea) return;

    event.preventDefault();
    setActiveId(nextArea.id);
    refs.current?.get(nextArea.id)?.focus();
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
    <section id="areas" className="scroll-mt-20 bg-ivory-100 py-20 lg:py-28">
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
          <h2 className="mt-4 font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-navy-900 text-balance sm:text-4xl lg:text-[2.75rem]">
            Un abordaje preciso para cada tipo de caso.
          </h2>
          <span
            aria-hidden="true"
            data-gsap="gold-line"
            className="mt-6 block h-px w-16 bg-gold-500"
          />
          <p className="mt-6 text-sm leading-relaxed text-ink-600 sm:text-base">
            Trabajo en CABA y en toda la Provincia de Buenos Aires sobre cuatro
            frentes concretos. Elegí el área que más se parezca a tu situación y
            vas a ver, con ejemplos reales, en qué casos puedo ayudarte y cómo
            encararíamos el reclamo.
          </p>
        </div>

        <div
          data-gsap="reveal-up"
          className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:items-start lg:gap-12"
        >
          <div className="min-w-0">
            <div
              role="tablist"
              aria-label="Áreas de práctica"
              className="flex flex-wrap gap-2 lg:hidden"
            >
              {areas.map((area, index) => {
                const isActive = area.id === activeArea?.id;

                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    ref={(node) => {
                      if (node) {
                        mobileTabRefs.current.set(area.id, node);
                      } else {
                        mobileTabRefs.current.delete(area.id);
                      }
                    }}
                    id={`area-tab-mobile-${area.id}`}
                    aria-selected={isActive}
                    aria-controls="area-detalle"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(area.id)}
                    onKeyDown={(event) =>
                      handleTabKeyDown(event, index, "horizontal", mobileTabRefs)
                    }
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100 focus-visible:outline-none",
                      isActive
                        ? "border-navy-900 bg-navy-900 text-ivory-50"
                        : "border-ivory-200 bg-white/70 text-ink-600 hover:border-gold-500/50 hover:text-navy-900",
                    )}
                  >
                    <AreaIcon
                      iconName={area.iconName}
                      className={cn(
                        "h-4 w-4",
                        isActive ? "text-gold-500" : "text-gold-600",
                      )}
                    />
                    {area.shortTitle}
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Áreas de práctica"
              aria-orientation="vertical"
              className="hidden lg:flex lg:flex-col lg:gap-2.5"
            >
              {areas.map((area, index) => {
                const isActive = area.id === activeArea?.id;

                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    ref={(node) => {
                      if (node) {
                        desktopTabRefs.current.set(area.id, node);
                      } else {
                        desktopTabRefs.current.delete(area.id);
                      }
                    }}
                    id={`area-tab-desktop-${area.id}`}
                    aria-selected={isActive}
                    aria-controls="area-detalle"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveId(area.id)}
                    onKeyDown={(event) =>
                      handleTabKeyDown(event, index, "vertical", desktopTabRefs)
                    }
                    className={cn(
                      "group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100 focus-visible:outline-none",
                      isActive
                        ? "border-ivory-200 bg-white shadow-[0_18px_40px_-32px_rgba(12,26,43,0.6)]"
                        : "border-transparent hover:border-ivory-200/80 hover:bg-white/60",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="practice-area-marker"
                        aria-hidden="true"
                        className="absolute top-1/2 left-0 h-9 w-[3px] -translate-y-1/2 rounded-r-full bg-gold-500"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                        isActive
                          ? "border-transparent bg-navy-900 text-gold-500"
                          : "border-ivory-200 bg-white text-ink-600 group-hover:text-navy-900",
                      )}
                    >
                      <AreaIcon
                        iconName={area.iconName}
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <span className="min-w-0 flex-1 text-[15px] font-medium text-ink-900">
                      {area.shortTitle}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0 text-gold-600 transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="area-detalle"
            role="tabpanel"
            aria-live="polite"
            className="min-w-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeArea && (
                <motion.div
                  key={activeArea.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory-200 bg-white shadow-[0_28px_70px_-48px_rgba(12,26,43,0.55)] lg:min-h-[580px]"
                >
                  <div
                    aria-hidden="true"
                    className="h-1 w-full bg-gradient-to-r from-gold-500 via-gold-600 to-gold-200"
                  />
                  <div className="flex-1 p-6 sm:p-8 lg:p-10">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-500">
                        <AreaIcon
                          iconName={activeArea.iconName}
                          className="h-5 w-5"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-gold-700 uppercase">
                          {activeArea.eyebrow}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl leading-tight font-semibold text-navy-900 sm:text-[1.75rem]">
                          {activeArea.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink-600 sm:text-base">
                      {activeArea.summary}
                    </p>

                    <div aria-hidden="true" className="mt-7 h-px w-full bg-ivory-200" />

                    <h4 className="mt-7 text-sm font-semibold tracking-wide text-ink-900">
                      ¿En qué situaciones te puedo ayudar?
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {activeArea.situations.map((situation) => (
                        <li
                          key={situation}
                          className="flex gap-3 text-sm leading-relaxed text-ink-600"
                        >
                          <Check
                            aria-hidden="true"
                            strokeWidth={2.4}
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                          />
                          <span>{situation}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <button
                        type="button"
                        onClick={() => handleSelectArea(activeArea.id)}
                        className="group inline-flex items-center justify-center gap-3 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-medium text-ivory-50 transition-colors duration-300 hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none"
                      >
                        <span>{activeArea.ctaLabel}</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-navy-900 transition-transform duration-300 group-hover:translate-x-0.5">
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                            strokeWidth={2}
                          />
                        </span>
                      </button>
                      <a
                        href={buildWhatsAppUrl(activeArea.whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-200 px-6 py-3.5 text-sm font-medium text-ink-900 transition-colors duration-300 hover:border-gold-500/60 hover:bg-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none"
                      >
                        <MessageCircle
                          aria-hidden="true"
                          strokeWidth={1.8}
                          className="h-4 w-4 text-gold-600"
                        />
                        Consultar por WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
