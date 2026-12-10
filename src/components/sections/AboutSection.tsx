"use client";

import { ArrowRight } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { hasConfirmedCredential, siteConfig } from "@/data/site-config";

export function AboutSection() {
  const hasCpacf = hasConfirmedCredential(siteConfig.brand.credentials.cpacf);
  const hasPba = hasConfirmedCredential(siteConfig.brand.credentials.pba);
  const showCredentials = hasCpacf || hasPba;

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-y border-gold-500/20 bg-navy-900 py-6 text-ivory-50 sm:scroll-mt-[72px] sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          data-gsap="reveal-up"
          className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                data-gsap="gold-line"
                className="h-px w-8 bg-gold-500"
              />
              <span className="text-xs font-semibold tracking-[0.22em] text-gold-500 uppercase">
                {siteConfig.about.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-3 font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-ivory-50 sm:text-4xl lg:text-[2.75rem]"
            >
              {siteConfig.about.compactTitle}
            </h2>

            <p className="mt-2 text-base leading-relaxed text-ivory-100/80 lg:text-[1.08rem]">
              {siteConfig.about.compactBio}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-gold-500/30 bg-navy-800/60 px-3.5 py-1.5 text-xs font-medium text-ivory-100 sm:text-sm">
                CABA y Provincia de Buenos Aires
              </span>
              <span className="inline-flex items-center rounded-full border border-gold-500/30 bg-navy-800/60 px-3.5 py-1.5 text-xs font-medium text-ivory-100 sm:text-sm">
                Presencial y online
              </span>
            </div>

            {showCredentials && (
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ivory-50/10 pt-4 text-xs text-ivory-100/70">
                {hasCpacf && (
                  <span>
                    <span className="font-semibold tracking-[0.14em] text-gold-500 uppercase">
                      CABA
                    </span>{" "}
                    {siteConfig.brand.credentials.cpacf}
                  </span>
                )}
                {hasPba && (
                  <span>
                    <span className="font-semibold tracking-[0.14em] text-gold-500 uppercase">
                      PBA
                    </span>{" "}
                    {siteConfig.brand.credentials.pba}
                  </span>
                )}
              </div>
            )}
          </div>

          <MazzeoMonogram
            size={68}
            variant="emblem"
            className="hidden shrink-0 opacity-90 sm:block"
          />
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-4 grid grid-cols-1 gap-3 border-t border-gold-500/20 pt-3 sm:mt-8 sm:gap-4 sm:pt-7 sm:grid-cols-3"
        >
          {siteConfig.processSteps.map((step, index) => (
            <div
              key={step.number}
              data-gsap="stagger-item"
              className="flex items-start gap-4 sm:flex-col sm:gap-2.5"
            >
              <span className="flex items-center gap-2 font-serif text-2xl leading-none text-gold-500 sm:text-3xl">
                {step.number}
                {index < siteConfig.processSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-gold-500/50"
                  />
                )}
              </span>
              <div>
                <p className="text-base font-semibold text-ivory-50">
                  {step.shortTitle ?? step.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ivory-100/70">
                  {step.shortDescription ?? step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
