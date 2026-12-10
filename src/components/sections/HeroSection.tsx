"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Scale } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-ivory-100 scroll-mt-20"
    >
      {/* Desktop full-bleed Oxford Navy backdrop lives inside the 7/12 column so the
          Navy/Parchment seam always matches the grid boundary at any viewport width. */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:min-h-[630px] lg:grid-cols-12 xl:min-h-[675px]">
          {/* Left column: editorial statement & pill CTAs */}
          <div className="relative pt-12 pb-14 sm:pt-16 sm:pb-16 lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:py-20 lg:pr-14 xl:py-24 xl:pr-16">
            {/* Mobile-only dark texture layer, extended to the viewport edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -right-5 -left-5 overflow-hidden bg-navy-900 sm:-right-8 sm:-left-8 lg:hidden"
            >
              <Image
                src={siteConfig.images.heroTexture}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-right-bottom opacity-22 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-navy-950/88 via-navy-900/82 to-navy-950/92" />
            </div>

            {/* Desktop Oxford Navy panel anchored to the column's right edge */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 -left-[100vw] overflow-hidden rounded-tr-[52px] bg-navy-900"
            >
              <Image
                src={siteConfig.images.heroTexture}
                alt=""
                fill
                priority
                sizes="60vw"
                data-gsap="hero-texture-parallax"
                className="scale-110 object-cover object-right opacity-28 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/86 to-navy-900/72" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/35" />
              <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-gold-500/35 via-gold-500/15 to-transparent" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <div
                data-gsap="hero-badge"
                className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/30 bg-navy-800/75 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-200 backdrop-blur-sm"
              >
                <Scale
                  className="h-3.5 w-3.5 shrink-0 text-gold-500"
                  aria-hidden="true"
                />
                <span>{siteConfig.hero.badge}</span>
              </div>

              <h1
                id="hero-heading"
                data-gsap="hero-title"
                className="mt-6 font-serif text-4xl leading-[1.06] font-semibold tracking-[-0.015em] text-balance text-ivory-50 sm:text-5xl lg:text-[3.5rem] xl:text-[3.95rem]"
              >
                {siteConfig.hero.title}
              </h1>

              <p
                data-gsap="hero-subtitle"
                className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ivory-100/85 sm:text-[1.06rem]"
              >
                {siteConfig.hero.subtitle}
              </p>

              <div
                data-gsap="hero-ctas"
                className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.hero.primaryWhatsappPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-4 rounded-full bg-gold-500 py-2 pr-2 pl-6 text-sm font-semibold text-navy-950 shadow-[0_12px_30px_rgba(201,169,110,0.28)] transition-all duration-200 hover:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 sm:justify-start"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-950 text-gold-500 transition-transform duration-200 group-hover:scale-105">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href="#contacto"
                  className="group inline-flex items-center justify-between gap-4 rounded-full bg-ivory-50 py-2 pr-2 pl-6 text-sm font-semibold text-navy-900 shadow-sm transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 sm:justify-start"
                >
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>

              <p
                data-gsap="hero-hours"
                className="mt-8 flex items-center gap-2.5 text-xs leading-relaxed text-ivory-200/75"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                />
                <span>{siteConfig.brand.hours}</span>
              </p>
            </div>
          </div>

          {/* Right column: editorial studio portrait on matching warm parchment */}
          <div className="relative bg-ivory-100 py-8 sm:py-10 lg:col-span-5 lg:flex lg:items-stretch lg:bg-transparent lg:p-0">
            <div
              data-gsap="hero-portrait"
              className="relative mx-auto aspect-[3/4] max-h-[460px] w-full max-w-[380px] overflow-hidden rounded-2xl border border-ivory-200/90 bg-ivory-100 shadow-[0_18px_45px_rgba(12,26,43,0.08)] lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[630px] lg:max-h-none lg:max-w-none lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none xl:min-h-[675px]"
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
                  sizes="(min-width: 1024px) 44vw, 380px"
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ivory-100/35 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
