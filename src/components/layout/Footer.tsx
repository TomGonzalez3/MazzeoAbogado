import { ArrowRight, AtSign } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const navigationLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Áreas", href: "#areas" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="bg-ivory-100">
      <div className="rounded-t-[36px] bg-navy-950 pt-16 pb-24 text-ivory-50 lg:rounded-t-[48px] lg:pt-24 lg:pb-12">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="overflow-hidden pb-[0.08em]">
              <h2
                data-gsap="footer-headline"
                className="font-serif text-5xl leading-[0.95] font-normal tracking-[-0.025em] text-balance text-ivory-50 sm:text-7xl lg:text-[6rem] xl:text-[6.5rem]"
              >
                Hablemos de{" "}
                <span className="italic text-gold-500">tu caso.</span>
              </h2>
            </div>

            <a
              href={buildWhatsAppUrl(siteConfig.hero.primaryWhatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-gold-500 py-2 pr-2 pl-6 text-sm font-medium text-navy-950 transition-colors duration-300 hover:bg-gold-600 hover:text-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none lg:self-auto"
            >
              Consultar por WhatsApp
              <span className="flex size-10 items-center justify-center rounded-full bg-ivory-50 text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight
                  className="size-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>

          <div className="mt-14 grid gap-10 border-t border-ivory-50/10 pt-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] lg:items-start lg:gap-14">
            <div className="flex items-start gap-3">
              <MazzeoMonogram
                size={40}
                variant="emblem"
                className="shrink-0"
              />
              <div>
                <p className="font-serif text-base leading-snug text-ivory-50 sm:text-lg">
                  Dr. {siteConfig.brand.name}
                  <span className="mx-2 text-gold-500" aria-hidden="true">
                    |
                  </span>
                  {siteConfig.brand.titleSuffix}
                  <span aria-hidden="true" className="text-ivory-200/50">
                    {" "}
                    ·{" "}
                  </span>
                  {siteConfig.brand.jurisdictionShort}
                </p>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ivory-200/70">
                  {siteConfig.brand.jurisdiction}. Atención presencial y por
                  videollamada.
                </p>
              </div>
            </div>

            <nav aria-label="Navegación del sitio">
              <p className="text-[11px] font-medium tracking-[0.22em] text-gold-200/60 uppercase">
                Recorrido
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-ivory-200/80 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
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
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      siteConfig.hero.primaryWhatsappPrefill,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ivory-200/80 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
                  >
                    {siteConfig.brand.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="text-ivory-200/80 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
                  >
                    {siteConfig.brand.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory-200/80 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
                  >
                    <AtSign className="size-3.5 text-gold-500" aria-hidden="true" />
                    {siteConfig.brand.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-ivory-50/10 pt-6 text-xs leading-relaxed text-ivory-200/55 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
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
