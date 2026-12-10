"use client";

import Image from "next/image";

import { siteConfig } from "@/data/site-config";

export function ProcessBandSection() {
  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="relative scroll-mt-20 overflow-hidden bg-navy-900 pt-20 pb-28 text-ivory-50 lg:pt-28 lg:pb-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={siteConfig.images.heroTexture}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-900/80 to-navy-950/95" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div data-gsap="reveal-up" className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.24em] text-gold-200/80 uppercase">
            Metodología
          </p>
          <h2
            id="process-heading"
            className="mt-5 font-serif text-3xl leading-[1.06] font-normal tracking-[-0.015em] text-ivory-50 text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Acompañamiento legal{" "}
            <span className="italic text-gold-500">simple y claro</span>
          </h2>
        </div>

        <div
          data-gsap="stagger-group"
          className="mt-14 grid grid-cols-1 divide-y divide-ivory-50/15 md:mt-18 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {siteConfig.processSteps.map((step) => (
            <div
              key={step.number}
              data-gsap="stagger-item"
              className="py-9 md:px-9 md:py-0 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-serif text-sm text-gold-500">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl leading-[1.15] font-normal text-ivory-50">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory-100/70">
                {step.shortDescription ?? step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 rounded-t-[36px] bg-ivory-50 lg:h-14 lg:rounded-t-[48px]"
      />
    </section>
  );
}
