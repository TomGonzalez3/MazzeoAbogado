import { ArrowRight, AtSign } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const navigationLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Áreas", href: "#areas" },
  ...(siteConfig.sections.coverage
    ? [{ label: "Cobertura", href: "#cobertura" }]
    : []),
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="border-t-[3px] border-gold-500 bg-navy-950 pt-12 pb-16 text-white lg:pt-24 lg:pb-12">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                data-gsap="footer-headline"
                className="font-display-boca text-[2.4rem] text-balance text-white sm:text-6xl lg:text-[5.2rem] xl:text-[5.75rem]"
              >
                Hablemos de tu caso.
              </h2>
            </div>

            <a
              href={buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] shrink-0 touch-manipulation items-center gap-3 self-start rounded-[4px] bg-gold-500 px-6 py-3 text-[13px] font-bold tracking-[0.09em] text-navy-950 uppercase transition-colors duration-200 hover:bg-gold-600 hover:text-white focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none lg:self-auto"
            >
              Consultar por WhatsApp
              <ArrowRight
                className="size-4"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-white/10 pt-7 sm:pt-10 lg:mt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] lg:items-start lg:gap-14">
            <div className="col-span-2 flex items-start gap-3 sm:col-span-1 lg:col-span-1">
              <MazzeoMonogram
                size={40}
                variant="emblem"
                className="shrink-0"
              />
              <div>
                <p className="font-wordmark-boca text-[1rem] leading-none text-white">
                  Mazzeo
                </p>
                <p className="mt-1.5 text-sm leading-snug text-slate-200">
                  Dr. {siteConfig.brand.name}
                  <span className="mx-2 text-gold-500" aria-hidden="true">
                    |
                  </span>
                  {siteConfig.brand.titleSuffix}
                  <span aria-hidden="true" className="text-slate-300">
                    {" "}
                    ·{" "}
                  </span>
                  {siteConfig.brand.jurisdictionShort}
                </p>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-300">
                  {siteConfig.brand.jurisdiction}. Atención presencial y por
                  videollamada.
                </p>
              </div>
            </div>

            <nav aria-label="Navegación del sitio">
              <p className="text-[11px] font-medium tracking-[0.22em] text-gold-200/60 uppercase">
                Recorrido
              </p>
              <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-0.5 text-sm sm:mt-4 lg:gap-y-2.5">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-slate-300 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none lg:min-h-0 lg:py-0"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sm:col-span-2 lg:col-span-1">
              <p className="text-[11px] font-medium tracking-[0.22em] text-gold-200/60 uppercase">
                Contacto
              </p>
              <ul className="mt-2 space-y-0.5 text-sm sm:mt-4 lg:space-y-2.5">
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      siteConfig.hero.primaryWhatsappPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-slate-300 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none lg:min-h-0 lg:py-0"
                  >
                    {siteConfig.brand.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="inline-flex min-h-11 items-center break-all text-slate-300 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none lg:min-h-0 lg:break-normal lg:py-0"
                  >
                    {siteConfig.brand.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-300 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none lg:min-h-0 lg:py-0"
                  >
                    <AtSign className="size-3.5 text-gold-500" aria-hidden="true" />
                    {siteConfig.brand.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 text-[13px] leading-relaxed text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:mt-10 lg:pt-6 lg:text-xs lg:text-slate-300">
            <p>
              © {new Date().getFullYear()} {siteConfig.brand.name} ·{" "}
              {siteConfig.brand.titleSuffix}. Todos los derechos reservados.
            </p>
            <p className="max-w-xl sm:text-right">
              Información orientativa; la consulta web no constituye relación
              abogado-cliente hasta su confirmación profesional.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
