import { siteConfig } from "@/data/site-config";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "https://estudiomazzeo.com.ar";
  return raw.replace(/\/+$/, "");
}

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
] as const;

const ATTORNEY_DESCRIPTION =
  "Abogado con atención directa del Dr. Ezequiel Mazzeo en reclamos por accidentes de tránsito, accidentes laborales ante la ART, conflictos de derecho laboral y sucesiones en la Ciudad Autónoma de Buenos Aires y la Provincia de Buenos Aires. Primera evaluación sin costo, honorarios informados por escrito y seguimiento del expediente por WhatsApp y correo electrónico.";

export function buildStructuredDataGraph() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: siteConfig.brand.fullTitle,
        inLanguage: "es-AR",
        publisher: { "@id": `${siteUrl}/#attorney` },
      },
      {
        "@type": ["Attorney", "LegalService"],
        "@id": `${siteUrl}/#attorney`,
        name: "Dr. Ezequiel Mazzeo — Abogado",
        url: `${siteUrl}/`,
        image: `${siteUrl}${siteConfig.images.heroLawyer}`,
        description: ATTORNEY_DESCRIPTION,
        telephone: siteConfig.brand.whatsappDisplay,
        email: siteConfig.brand.email,
        sameAs: [siteConfig.brand.instagramUrl],
        areaServed: [
          {
            "@type": "City",
            name: "Ciudad Autónoma de Buenos Aires",
          },
          {
            "@type": "AdministrativeArea",
            name: "Provincia de Buenos Aires",
          },
        ],
        availableLanguage: ["es-AR", "es"],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [...WEEKDAYS],
          opens: "09:00",
          closes: "18:30",
        },
        knowsAbout: siteConfig.practiceAreas.map((area) => area.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios legales",
          itemListElement: siteConfig.practiceAreas.map((area) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: area.title,
              description: area.summary,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: siteConfig.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
