"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Scale } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-16 overflow-x-clip bg-navy-950 sm:scroll-mt-[72px] lg:bg-ivory-100"
    >
      {/* Mobile-only dark texture layer, extended to the viewport edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-navy-950 lg:hidden"
      >
        <Image
          src={siteConfig.images.heroTexture}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right-bottom opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/92 via-navy-900/85 to-navy-950/95" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:min-h-[560px] lg:grid-cols-12 xl:min-h-[600px]">
          {/* Portrait column: desktop-only editorial right column. Mobile integrates
              the lawyer as a compact identity header instead of a floating card. */}
          <div className="relative hidden lg:order-last lg:col-span-5 lg:flex lg:items-stretch lg:bg-ivory-100">
            <div
              data-gsap="hero-portrait"
              className="relative mx-auto aspect-[3/4] w-[168px] overflow-hidden rounded-2xl border border-gold-500/30 bg-ivory-100 shadow-[0_18px_45px_rgba(0,0,0,0.28)] sm:w-[250px] lg:mx-0 lg:aspect-auto lg:h-full lg:w-full lg:max-w-none lg:rounded-none lg:border-0 lg:shadow-none"
            >
              <div
                data-gsap="hero-portrait-parallax"
                className="absolute inset-0"
              >
                <Image
                  src={siteConfig.images.heroLawyer}
                  alt={`Dr. ${siteConfig.brand.name}, ${siteConfig.brand.titleSuffix}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 44vw, 250px"
                  className="object-cover object-top"
                />
              </div>
              {/* Seamless parchment edge feathering on desktop so the portrait integrates effortlessly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,var(--ivory-100)_0%,transparent_9%,transparent_91%,var(--ivory-100)_100%)] lg:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-ivory-100/35 via-transparent to-transparent lg:block"
              />
            </div>
          </div>

          {/* Text column: below the portrait on mobile, 7-column navy panel on desktop */}
          <div className="relative order-last pt-2.5 pb-5 sm:pt-5 sm:pb-12 lg:order-first lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:border-r lg:border-gold-500/25 lg:py-16 lg:pr-14 xl:py-20 xl:pr-16">
            {/* Desktop Oxford Navy panel anchored to the column's right edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 -left-[100vw] hidden overflow-hidden bg-navy-950 lg:block"
            >
              <Image
                src={siteConfig.images.heroTexture}
                alt=""
                fill
                priority
                sizes="60vw"
                data-gsap="hero-texture-parallax"
                className="scale-110 object-cover object-right opacity-25 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-navy-900/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/40" />
              <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-gold-500/35 via-gold-500/15 to-transparent" />
            </div>

            <div className="relative z-10 max-w-2xl">
              {/* Single owner of data-gsap="hero-badge": compact mobile identity
                  header + desktop badge pill animate together as one element. */}
              <div
                data-gsap="hero-badge"
                className="flex flex-col items-start gap-3 sm:gap-0"
              >
                <div className="flex w-full items-center gap-3 lg:hidden">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-ivory-100 ring-2 ring-gold-500/50">
                    <Image
                      src={siteConfig.images.heroLawyer}
                      alt={`Dr. ${siteConfig.brand.name}, ${siteConfig.brand.titleSuffix}`}
                      fill
                      priority
                      sizes="56px"
                      className="scale-125 object-cover object-[50%_18%]"
                    />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-serif text-lg leading-tight font-semibold text-ivory-50">
                      Dr. {siteConfig.brand.name}
                    </span>
                    <span className="mt-0.5 text-xs font-medium text-gold-200">
                      {siteConfig.brand.titleSuffix} ·{" "}
                      {siteConfig.brand.jurisdictionShort}
                    </span>
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-navy-800/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-gold-200 backdrop-blur-sm sm:text-sm">
                  <Scale
                    className="h-3.5 w-3.5 shrink-0 text-gold-500"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.hero.badge}</span>
                </div>
              </div>

              <h1
                id="hero-heading"
                data-gsap="hero-title"
                className="mt-3 font-serif text-[2.2rem] leading-[1.06] font-semibold tracking-[-0.015em] text-balance text-ivory-50 sm:mt-5 sm:text-5xl lg:mt-6 lg:text-[3.75rem] xl:text-[4.25rem]"
              >
                {siteConfig.hero.title}
              </h1>

              <p
                data-gsap="hero-subtitle"
                className="mt-2.5 max-w-xl text-base leading-relaxed text-ivory-100/85 sm:mt-5 sm:text-lg lg:text-[1.15rem]"
              >
                {siteConfig.hero.subtitle}
              </p>

              <div
                data-gsap="hero-ctas"
                className="mt-3.5 flex items-stretch gap-2.5 sm:mt-7 sm:gap-3.5"
              >
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.hero.primaryWhatsappPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-1 items-center justify-between gap-2 rounded-full bg-gold-500 py-2 pr-2 pl-4 text-sm font-semibold text-navy-950 shadow-[0_12px_30px_rgba(212,175,55,0.28)] transition-all duration-200 hover:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 sm:flex-none sm:gap-4 sm:py-2 sm:pr-2 sm:pl-6 sm:text-[0.95rem] lg:text-base"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-500 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
                    <MessageCircle
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </a>

                <a
                  href="#areas"
                  className="group inline-flex flex-1 items-center justify-between gap-2 rounded-full border border-ivory-50/20 bg-transparent py-2 pr-2 pl-4 text-sm font-semibold text-ivory-50 transition-colors duration-200 hover:border-gold-500/50 hover:bg-ivory-50/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 sm:flex-none sm:gap-4 sm:py-2 sm:pr-2 sm:pl-6 sm:text-[0.95rem] lg:text-base"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-9 sm:w-9">
                    <ArrowRight
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>

              <p
                data-gsap="hero-hours"
                className="mt-2.5 flex items-center gap-2.5 text-xs leading-relaxed text-ivory-200/75 sm:mt-6 sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                />
                <span>{siteConfig.hero.trustLine}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
