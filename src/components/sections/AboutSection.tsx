"use client";

import Image from "next/image";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { hasConfirmedCredential, siteConfig } from "@/data/site-config";

const PILLARS = [
  { title: "Jurisdicción", detail: "CABA y Provincia de Buenos Aires" },
  { title: "Honorarios", detail: "Por escrito antes de iniciar" },
  { title: "Seguimiento", detail: "Directo con el titular" },
] as const;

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
      className="scroll-mt-20 bg-white py-12 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-10">
          {showOfficePhoto && officePhotoSrc.length > 0 ? (
            <div
              data-gsap="reveal-up"
              className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-navy-900 lg:col-span-5 lg:aspect-auto lg:min-h-[500px]"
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
              className="relative hidden min-h-[340px] items-center justify-center overflow-hidden rounded-[4px] bg-navy-900 p-10 lg:col-span-5 lg:flex lg:min-h-[500px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-desktop-about opacity-[0.09] mix-blend-luminosity"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 rounded-[2px] border border-gold-500/20"
              />
              <div className="relative flex flex-col items-center text-center">
                <MazzeoMonogram size={64} variant="emblem" />
                <p className="mt-7 text-[10px] font-medium tracking-[0.28em] text-slate-300/70 uppercase">
                  DR. EZEQUIEL MAZZEO · CABA &amp; PBA
                </p>
              </div>
            </div>
          )}

          <div
            data-gsap="reveal-up"
            className="flex flex-col justify-between rounded-[4px] border border-[#DCE3ED] bg-[#F5F7FA] p-5 min-[360px]:p-6 sm:p-10 lg:col-span-7 lg:p-14"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A3C] uppercase">
                ESTUDIO JURÍDICO MAZZEO
              </p>

              <div className="mt-4 overflow-hidden pb-[0.08em] sm:mt-5">
                <h2
                  id="about-heading"
                  data-gsap="mask-reveal"
                  className="font-display-boca text-[2.1rem] leading-[1.02] font-extrabold tracking-[-0.02em] text-navy-900 text-balance sm:text-5xl lg:text-[3.2rem]"
                >
                  Hablás directo con quien lleva tu caso.
                </h2>
              </div>

              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#4A5568] sm:mt-6 sm:space-y-4 sm:text-base lg:text-[1.03rem]">
                <p>{siteConfig.about.compactBio}</p>
                <p>{siteConfig.about.lead}</p>
              </div>
            </div>

            {showCredentials && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DCE3ED] pt-6 text-xs text-[#4A5568]">
                {hasCpacf && (
                  <span>
                    <span className="font-medium tracking-[0.14em] text-[#8A6A3C] uppercase">
                      CABA
                    </span>{" "}
                    {siteConfig.brand.credentials.cpacf}
                  </span>
                )}
                {hasPba && (
                  <span>
                    <span className="font-medium tracking-[0.14em] text-[#8A6A3C] uppercase">
                      PBA
                    </span>{" "}
                    {siteConfig.brand.credentials.pba}
                  </span>
                )}
              </div>
            )}

            <div
              data-gsap="stagger-group"
              className="mt-6 grid grid-cols-3 gap-3 border-t border-[#DCE3ED] pt-5 sm:mt-8 sm:gap-6 sm:pt-7"
            >
              {PILLARS.map((pillar) => (
                <div key={pillar.title} data-gsap="stagger-item">
                  <p className="font-serif text-base leading-tight font-normal text-navy-900 sm:text-2xl lg:text-[1.75rem]">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#4A5568] sm:text-sm sm:leading-relaxed">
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
