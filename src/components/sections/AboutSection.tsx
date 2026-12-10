"use client";

import Image from "next/image";
import { Check, Scale } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { siteConfig } from "@/data/site-config";

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-ivory-50 py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial architectural photo column */}
          <div className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:mx-0 lg:max-w-none">
            <div className="relative pb-4 pr-3.5 sm:pb-5 sm:pr-5">
              {/* Offset champagne-gold architectural frame */}
              <div
                aria-hidden="true"
                data-gsap="about-frame"
                className="pointer-events-none absolute top-4 right-0 bottom-0 left-4 rounded-2xl border border-gold-500/60 sm:top-5 sm:left-5"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ivory-200 shadow-[0_24px_54px_rgba(12,26,43,0.12)]">
                <div data-gsap="about-parallax" className="absolute inset-0">
                  <Image
                    src={siteConfig.images.aboutTribunales}
                    alt="Columnata neoclásica de Tribunales en Buenos Aires"
                    fill
                    sizes="(min-width: 1024px) 42vw, 460px"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/65 via-navy-950/20 to-transparent"
                />

                {/* Minimalist floating seal */}
                <div
                  data-gsap="about-seal"
                  className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl border border-gold-500/30 bg-navy-900/92 px-4 py-3 text-ivory-50 shadow-lg backdrop-blur-md sm:inset-x-5 sm:bottom-5"
                >
                  <MazzeoMonogram
                    size={34}
                    variant="emblem"
                    className="shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold-200 uppercase">
                      {siteConfig.brand.jurisdictionShort}
                    </p>
                    <p className="truncate text-xs text-ivory-100/85">
                      {siteConfig.brand.instagramHandle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial copy & credentials column */}
          <div className="lg:col-span-7">
            <div data-gsap="reveal-up">
              <div className="inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  data-gsap="gold-line"
                  className="h-px w-8 bg-gold-500"
                />
                <span className="text-xs font-semibold tracking-[0.22em] text-gold-700 uppercase">
                  {siteConfig.about.eyebrow}
                </span>
              </div>

              <h2
                id="about-heading"
                className="mt-4 font-serif text-3xl leading-[1.12] font-semibold tracking-[-0.01em] text-balance text-navy-900 sm:text-4xl lg:text-[2.75rem]"
              >
                {siteConfig.about.title}
              </h2>

              <p className="mt-5 text-lg leading-relaxed font-medium text-navy-900/90">
                {siteConfig.about.lead}
              </p>

              <div className="mt-5 space-y-4 text-[0.97rem] leading-[1.78] text-ink-600">
                {siteConfig.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div data-gsap="stagger-group">
              <ul className="mt-7 space-y-3">
                {siteConfig.about.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    data-gsap="stagger-item"
                    className="flex items-start gap-3 text-sm font-medium text-navy-900 sm:text-[0.95rem]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/18 text-gold-600 ring-1 ring-gold-500/30">
                      <Check
                        className="h-3.5 w-3.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Discreet professional credentials card */}
              <div
                data-gsap="stagger-item"
                className="mt-8 rounded-2xl border border-ivory-200 bg-ivory-100/80 p-5 sm:p-6"
              >
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-navy-900 uppercase">
                  <Scale
                    className="h-4 w-4 shrink-0 text-gold-600"
                    aria-hidden="true"
                  />
                  <span>Matrículas y habilitación profesional</span>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <div className="rounded-xl border border-ivory-200/90 bg-ivory-50/90 px-4 py-3">
                    <dt className="text-[0.7rem] font-semibold tracking-[0.14em] text-gold-700 uppercase">
                      Ciudad de Buenos Aires
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-navy-900">
                      {siteConfig.brand.credentials.cpacf}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-ivory-200/90 bg-ivory-50/90 px-4 py-3">
                    <dt className="text-[0.7rem] font-semibold tracking-[0.14em] text-gold-700 uppercase">
                      Provincia de Buenos Aires
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-navy-900">
                      {siteConfig.brand.credentials.pba}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 border-t border-ivory-200 pt-3.5 text-xs leading-relaxed text-ink-600">
                  {siteConfig.brand.credentials.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
