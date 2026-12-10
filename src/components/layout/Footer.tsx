import { ArrowUpRight, AtSign, MessageCircle } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const navigationLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Áreas", href: "#areas" },
  { label: "Cómo trabajo", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.hero.primaryWhatsappPrefill,
  );

  return (
    <footer className="bg-navy-950 text-ivory-50">
      <div className="mx-auto w-full max-w-7xl px-5 pt-16 pb-24 sm:px-8 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-8 border-b border-gold-500/20 pb-14 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-gold-500 uppercase">
              <span
                aria-hidden="true"
                data-gsap="gold-line"
                className="h-px w-8 bg-gold-500/60"
              />
              Estudio Jurídico · CABA y PBA
            </p>
            <h2
              data-gsap="footer-headline"
              className="mt-5 font-serif text-4xl leading-[0.98] font-semibold text-ivory-50 text-balance sm:text-6xl lg:text-7xl"
            >
              Hablemos de tu caso.
            </h2>
          </div>

          <div data-gsap="reveal-up" className="flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-200 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Consultar por WhatsApp
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2.5 rounded-full border border-ivory-50/25 px-5 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:border-gold-500/60 hover:text-gold-200 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none"
            >
              Enviar formulario
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_auto] lg:items-start lg:gap-12">
          <div className="flex items-start gap-4">
            <MazzeoMonogram
              size={48}
              variant="emblem"
              className="shrink-0"
            />
            <div>
              <p className="font-serif text-xl text-ivory-50">
                {siteConfig.brand.name}
                <span className="mx-2 text-gold-500" aria-hidden="true">
                  |
                </span>
                {siteConfig.brand.titleSuffix}
              </p>
              <p className="mt-1 text-sm text-ivory-200/80">
                {siteConfig.brand.jurisdiction}
              </p>
            </div>
          </div>

          <nav aria-label="Navegación del sitio">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-ivory-200/75 uppercase">
              Navegación
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ivory-200/85 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-ivory-200/75 uppercase">
              Instagram
            </p>
            <a
              href={siteConfig.brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-2 text-sm text-ivory-200/85 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
            >
              <AtSign className="size-4 text-gold-500" aria-hidden="true" />
              {siteConfig.brand.instagramHandle}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-gold-500/20 pt-6 text-xs leading-relaxed text-ivory-200/75 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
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
    </footer>
  );
}
