"use client";

import Image from "next/image";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { hasConfirmedCredential, siteConfig } from "@/data/site-config";

const PILLARS = [
  { title: "Trato directo", detail: "Siempre con el titular" },
  { title: "CABA y PBA", detail: "Presencial y virtual" },
  { title: "Sin costo", detail: "Primera evaluación" },
] as const;

// Art-directed fallback: mobile never downloads the 2.4 MB desktop texture.
const TRANSPARENT_PX =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function AboutSection() {
  const hasCpacf = hasConfirmedCredential(siteConfig.brand.credentials.cpacf);
  const hasPba = hasConfirmedCredential(siteConfig.brand.credentials.pba);
  const showCredentials = hasCpacf || hasPba;

  // Widen the literal types so adding a real photo later is a one-file change.
  const showOfficePhoto: boolean = siteConfig.about.showOfficePhoto;
  const officePhotoSrc: string = siteConfig.images.aboutLawyerOffice;

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-ivory-50 py-12 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-10">
          {showOfficePhoto && officePhotoSrc.length > 0 ? (
            <div
              data-gsap="reveal-up"
              className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-navy-900 lg:col-span-5 lg:aspect-auto lg:min-h-[500px] lg:rounded-[28px]"
            >
              <Image
                src={officePhotoSrc}
                alt={`Dr. ${siteConfig.brand.name} en su estudio jurídico`}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div
              data-gsap="reveal-up"
              className="relative hidden min-h-[340px] items-center justify-center overflow-hidden rounded-[28px] bg-navy-900 p-10 lg:col-span-5 lg:flex lg:min-h-[500px]"
            >
              <picture>
                <source
                  media="(min-width: 1024px)"
                  srcSet={siteConfig.images.aboutTribunales}
                />
                <img
                  src={TRANSPARENT_PX}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.09] mix-blend-luminosity"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 rounded-[20px] border border-gold-500/20"
              />
              <div className="relative flex flex-col items-center text-center">
                <MazzeoMonogram size={64} variant="emblem" />
                <p className="mt-7 text-[10px] font-medium tracking-[0.28em] text-gold-200/55 uppercase">
                  DR. EZEQUIEL MAZZEO · CABA &amp; PBA
                </p>
              </div>
            </div>
          )}

          <div
            data-gsap="reveal-up"
            className="flex flex-col justify-between rounded-[24px] border border-ivory-200/80 bg-ivory-100 p-6 sm:p-10 lg:col-span-7 lg:rounded-[28px] lg:p-14"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-gold-700 uppercase">
                ESTUDIO JURÍDICO MAZZEO
              </p>

              <div className="mt-4 overflow-hidden pb-[0.08em] sm:mt-5">
                <h2
                  id="about-heading"
                  data-gsap="mask-reveal"
                  className="font-serif text-[2.1rem] leading-[1.02] font-normal tracking-[-0.015em] text-navy-900 text-balance sm:text-5xl lg:text-[3.5rem]"
                >
                  Hablás directo con{" "}
                  <span className="italic text-gold-600">
                    quien lleva tu caso.
                  </span>
                </h2>
              </div>

              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-600 sm:mt-6 sm:space-y-4 sm:text-base lg:text-[1.03rem]">
                <p>{siteConfig.about.compactBio}</p>
                <p>{siteConfig.about.lead}</p>
              </div>
            </div>

            {showCredentials && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ivory-200 pt-6 text-xs text-ink-600">
                {hasCpacf && (
                  <span>
                    <span className="font-medium tracking-[0.14em] text-gold-700 uppercase">
                      CABA
                    </span>{" "}
                    {siteConfig.brand.credentials.cpacf}
                  </span>
                )}
                {hasPba && (
                  <span>
                    <span className="font-medium tracking-[0.14em] text-gold-700 uppercase">
                      PBA
                    </span>{" "}
                    {siteConfig.brand.credentials.pba}
                  </span>
                )}
              </div>
            )}

            <div
              data-gsap="stagger-group"
              className="mt-6 grid grid-cols-3 gap-3 border-t border-ivory-200 pt-5 sm:mt-8 sm:gap-6 sm:pt-7"
            >
              {PILLARS.map((pillar) => (
                <div key={pillar.title} data-gsap="stagger-item">
                  <p className="font-serif text-base leading-tight font-normal text-navy-900 sm:text-2xl lg:text-[1.75rem]">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-snug text-ink-600 sm:text-sm sm:leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
