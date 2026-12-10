"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

// 1×1 transparent fallback for art-directed <picture> textures: mobile never
// downloads the multi-megabyte desktop PNGs that sit behind `hidden lg:block`.
const TRANSPARENT_PX =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function HeroSection() {
  const portraitAlt = `Dr. ${siteConfig.brand.name}, ${siteConfig.brand.titleSuffix}`;

  return (
    // No z-index, transform, opacity or isolation here: this section must stay
    // outside the stacking context game so the cut-out portrait (z-40) can pass
    // in front of the fixed Navbar (z-30) while scrolling.
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-[68px] overflow-x-clip bg-ivory-100"
    >
      {/* Desktop: architectural texture on the ivory half of the composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-[56%] z-0 hidden overflow-hidden lg:block"
      >
        <Image
          src={siteConfig.images.aboutTribunales}
          alt=""
          fill
          sizes="45vw"
          className="object-cover object-center opacity-[0.14] mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory-100 via-ivory-100/45 to-ivory-100/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory-100/70 via-transparent to-ivory-100/40" />
      </div>

      {/* Desktop: asymmetric navy panel on the left. Full bleed from the very
          top so it reads as one continuous surface with the top bar instead of
          a floating card. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[57%] overflow-hidden bg-navy-900 lg:block xl:w-[56%]"
      >
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={siteConfig.images.heroTexture}
          />
          <img
            src={TRANSPARENT_PX}
            alt=""
            data-gsap="hero-texture-parallax"
            className="absolute inset-0 h-full w-full scale-110 object-cover object-right opacity-[0.17] mix-blend-luminosity"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-850/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-navy-950/35" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-gold-500/40 via-gold-500/15 to-transparent" />
      </div>

      {/* Desktop: cut-out portrait breaking the split, above the top bar. The
          bottom mask dissolves the torso into the composition instead of
          slicing it against the straight edge of the next section. */}
      <div
        data-gsap="hero-portrait"
        className="pointer-events-none absolute bottom-0 left-[50%] z-40 hidden aspect-[692/995] h-[82%] select-none lg:block xl:left-[50%] xl:h-[85%]"
      >
        <div
          data-gsap="hero-portrait-parallax"
          className="relative size-full [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
        >
          <picture>
            <source
              media="(min-width: 1024px)"
              srcSet={siteConfig.images.heroLawyerCutout}
            />
            <img
              src={TRANSPARENT_PX}
              alt={portraitAlt}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-contain object-bottom"
            />
          </picture>
        </div>
      </div>

      <div className="relative z-10">
        <div className="bg-navy-900 lg:bg-transparent">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="relative pt-16 pb-8 sm:pt-28 sm:pb-14 lg:max-w-[50%] lg:pt-32 lg:pb-20 xl:max-w-[48%]">
              <div data-gsap="hero-badge" className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-gold-500/80"
                />
                <span className="text-[11px] font-medium tracking-[0.2em] text-gold-200/85 uppercase">
                  CABA · Provincia de Buenos Aires
                </span>
              </div>

              <h1
                id="hero-heading"
                className="mt-5 font-serif text-[2.6rem] leading-[0.98] font-normal tracking-[-0.015em] text-ivory-50 sm:mt-7 sm:text-6xl lg:text-[4.55rem] xl:text-[5.15rem]"
              >
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span data-gsap="hero-line" className="block">
                    Defensa legal
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span data-gsap="hero-line" className="block">
                    clara y directa
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span
                    data-gsap="hero-line"
                    className="block italic text-gold-500"
                  >
                    en tu caso.
                  </span>
                </span>
              </h1>

              <p
                data-gsap="hero-subtitle"
                className="mt-4 max-w-md text-base leading-relaxed text-ivory-100/75 sm:mt-6 lg:text-[1.05rem]"
              >
                {siteConfig.hero.subtitle}
              </p>

              <div
                data-gsap="hero-ctas"
                className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.hero.primaryWhatsappPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-gold-500 py-2 pr-2 pl-6 text-sm font-medium text-navy-950 transition-colors duration-300 hover:bg-gold-600 hover:text-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
                >
                  Consultar ahora
                  <span className="flex size-9 items-center justify-center rounded-full bg-ivory-50 text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight
                      className="size-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </a>

                <a
                  href="#contacto"
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-ivory-50 py-2 pr-2 pl-6 text-sm font-medium text-navy-950 transition-colors duration-300 hover:bg-white focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
                >
                  Evaluación sin costo
                  <span className="flex size-9 items-center justify-center rounded-full bg-gold-500 text-ivory-50 transition-transform duration-300 group-hover:translate-x-0.5">
                    <MessageCircle
                      className="size-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>

              <p
                data-gsap="hero-hours"
                className="mt-5 text-[13px] leading-relaxed tracking-wide text-ivory-200/80 sm:mt-7 sm:text-xs"
              >
                Primera evaluación sin costo · Respuesta en el día
                <span className="hidden lg:inline">
                  {" "}
                  · {siteConfig.brand.whatsappDisplay}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Mobile: portrait stage on ivory, same navy → ivory transition */}
        <div className="relative overflow-hidden bg-ivory-100 lg:hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src={siteConfig.images.aboutTribunalesMobile}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-top opacity-[0.16] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ivory-100/50 via-ivory-100/70 to-ivory-100/95" />
          </div>

          <div className="relative flex w-full items-end justify-center [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]">
            <picture>
              <source
                media="(max-width: 1023px)"
                srcSet={siteConfig.images.heroLawyerCutoutMobile}
              />
              <img
                src={TRANSPARENT_PX}
                alt={portraitAlt}
                width={640}
                height={920}
                fetchPriority="high"
                className="h-auto w-[220px] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(6,16,30,0.18)] sm:w-[320px]"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
