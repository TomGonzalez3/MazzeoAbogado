"use client";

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
      className="relative scroll-mt-[68px] overflow-x-clip bg-navy-950 lg:bg-[#F5F7FA]"
    >
      {/* Desktop: architectural texture on the light half of the composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-[56%] z-0 hidden overflow-hidden lg:block"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-desktop-hero-right opacity-[0.10] mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F7FA] via-[#F5F7FA]/65 to-[#F5F7FA]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F7FA]/80 via-transparent to-[#F5F7FA]/45" />
      </div>

      {/* Desktop: asymmetric navy panel on the left. Full bleed from the very
          top so it reads as one continuous surface with the top bar instead of
          a floating card. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[57%] overflow-hidden bg-navy-900 lg:block xl:w-[56%]"
      >
        <div
          aria-hidden="true"
          data-gsap="hero-texture-parallax"
          className="absolute inset-0 scale-110 bg-desktop-hero-left opacity-[0.17] mix-blend-luminosity"
        />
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

      {/* Mobile: the whole hero is one continuous navy scene. The upward bleed
          guard prevents an elastic overscroll seam under the fixed Navbar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-48 z-0 h-48 bg-navy-950 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
      >
        <div className="absolute inset-0 bg-mobile-hero-texture opacity-[0.11] mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-900/25 to-navy-950/80" />
      </div>

      <div className="relative z-10 flex min-h-svh flex-col lg:block lg:min-h-0">
        <div className="lg:bg-transparent">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="relative pt-[88px] pb-4 sm:pt-28 sm:pb-14 lg:max-w-[50%] lg:pt-32 lg:pb-20 xl:max-w-[48%]">
              <div
                data-gsap="hero-badge"
                className="text-[11px] font-medium tracking-[0.16em] text-gold-200/85 uppercase"
              >
                CABA · Provincia de Buenos Aires
              </div>

              <h1
                id="hero-heading"
                className="mt-3 font-display-boca text-[2.4rem] leading-[0.98] font-extrabold tracking-[-0.025em] text-white min-[360px]:text-[2.65rem] sm:mt-6 sm:text-6xl lg:text-[4.35rem] xl:text-[4.95rem]"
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
                    className="block text-gold-500"
                  >
                    en tu caso.
                  </span>
                </span>
              </h1>

              <p
                data-gsap="hero-subtitle"
                className="mt-3 max-w-md text-base leading-relaxed text-slate-200/80 sm:mt-6 lg:text-[1.05rem]"
              >
                {siteConfig.hero.subtitle}
              </p>

              <div
                data-gsap="hero-ctas"
                className="mt-5 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.hero.primaryWhatsappPrefill,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[52px] touch-manipulation items-center justify-center gap-3 rounded-[4px] bg-gold-500 px-6 py-3 text-[13px] font-bold tracking-[0.09em] text-navy-950 uppercase transition-colors duration-200 hover:bg-gold-600 hover:text-white focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
                >
                  Consultar ahora
                  <MessageCircle
                    className="size-4"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contacto"
                  className="group inline-flex min-h-[52px] touch-manipulation items-center justify-center gap-3 rounded-[4px] border border-white/25 bg-navy-900/60 px-6 py-3 text-[13px] font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-200 hover:border-gold-500 hover:bg-navy-850 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
                >
                  Evaluación sin costo
                  <ArrowRight
                    className="size-4 text-gold-500"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              </div>

              <p
                data-gsap="hero-hours"
                className="mt-4 text-[13px] leading-relaxed tracking-wide text-slate-300/80 sm:mt-7 sm:text-xs"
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

        {/* Mobile: the cut-out is anchored to the foot of the same navy scene.
            A soft bottom mask dissolves the torso into the hero background, so
            the portrait reads as part of the scene instead of a photo strip. */}
        <div className="relative isolate -mt-6 flex-auto h-[clamp(230px,40svh,410px)] overflow-hidden lg:hidden">
          <div
            data-gsap="hero-portrait"
            className="relative flex h-full w-full items-start justify-center"
          >
            <div className="relative size-full [mask-image:linear-gradient(to_bottom,#000_0%,#000_64%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_64%,transparent_100%)]">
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
                  className="absolute top-0 left-1/2 h-auto w-[clamp(250px,86vw,420px)] max-w-none -translate-x-1/2 object-contain object-top select-none"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
