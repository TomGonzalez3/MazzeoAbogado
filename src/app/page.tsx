import { siteConfig } from "@/data/site-config";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-navy-950 px-6 py-24 text-center text-ivory-50">
      <p className="text-xs font-medium tracking-[0.3em] text-gold-500 uppercase">
        {siteConfig.brand.shortName} · {siteConfig.brand.titleSuffix}
      </p>
      <h1 className="max-w-2xl font-serif text-4xl leading-tight text-balance sm:text-5xl">
        {siteConfig.hero.title}
      </h1>
      <p className="max-w-xl text-sm leading-relaxed text-ivory-200 sm:text-base">
        Sitio en construcción. Muy pronto vas a encontrar acá toda la información
        sobre las áreas de práctica, el proceso de consulta y los canales de
        contacto directo.
      </p>
      <span aria-hidden="true" className="h-px w-16 bg-gold-500" />
    </main>
  );
}
