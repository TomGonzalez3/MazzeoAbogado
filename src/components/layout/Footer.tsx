import { AtSign } from "lucide-react";

import { MazzeoMonogram } from "@/components/brand/MazzeoMonogram";
import { siteConfig } from "@/data/site-config";

const navigationLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Áreas", href: "#areas" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-ivory-50">
      <div className="mx-auto w-full max-w-7xl px-5 pt-6 pb-20 sm:px-8 sm:pt-10 sm:pb-10 lg:px-10 lg:py-12">
        <div className="grid gap-4 border-b border-gold-500/20 pb-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-10">
          <div className="flex items-center gap-3">
            <MazzeoMonogram
              size={40}
              variant="emblem"
              className="shrink-0"
            />
            <div>
              <p className="font-serif text-base text-ivory-50 sm:text-lg">
                {siteConfig.brand.name}
                <span className="mx-2 text-gold-500" aria-hidden="true">
                  |
                </span>
                {siteConfig.brand.titleSuffix}
              </p>
              <p className="mt-0.5 text-sm text-ivory-200/80">
                {siteConfig.brand.jurisdiction}
              </p>
            </div>
          </div>

          <nav aria-label="Navegación del sitio">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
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

          <a
            href={siteConfig.brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-ivory-200/85 transition-colors hover:text-gold-200 focus-visible:text-gold-200 focus-visible:outline-none"
          >
            <AtSign className="size-3.5 text-gold-500" aria-hidden="true" />
            {siteConfig.brand.instagramHandle}
          </a>
        </div>

        <p
          aria-hidden="true"
          className="my-3 hidden text-center font-serif text-5xl leading-none tracking-[0.18em] text-ivory-50/10 select-none sm:my-4 sm:block sm:text-7xl lg:text-8xl"
        >
          MAZZEO
        </p>

        <div className="flex flex-col gap-2.5 border-t border-gold-500/20 pt-3.5 text-xs leading-relaxed text-ivory-200/75 sm:gap-3 sm:flex-row sm:pt-5 sm:items-center sm:justify-between sm:gap-8 sm:text-sm">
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
