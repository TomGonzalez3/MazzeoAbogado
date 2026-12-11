import type { Metadata, Viewport } from "next";
import { Archivo, Michroma } from "next/font/google";

import { siteConfig } from "@/data/site-config";

import "./globals.css";

const archivo = Archivo({
  weight: "variable",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const michroma = Michroma({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-brand",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://estudiomazzeo.com.ar";

const siteDescription =
  "Dr. Ezequiel Mazzeo, abogado en CABA y Provincia de Buenos Aires. Asesoramiento y representación en Accidentes de Tránsito, ART, Derecho Laboral y Sucesiones. Atención personal, lenguaje claro y seguimiento directo de tu caso.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.brand.fullTitle,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteDescription,
  applicationName: siteConfig.brand.fullTitle,
  authors: [{ name: siteConfig.brand.name }],
  creator: siteConfig.brand.name,
  publisher: siteConfig.brand.name,
  keywords: [
    "abogado",
    "abogado CABA",
    "abogado Provincia de Buenos Aires",
    "accidentes de tránsito",
    "ART",
    "accidentes laborales",
    "derecho laboral",
    "sucesiones",
    "Ezequiel Mazzeo",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: siteConfig.brand.fullTitle,
    title: siteConfig.hero.title,
    description: siteDescription,
    images: [
      {
        url: siteConfig.images.heroLawyer,
        width: 864,
        height: 1152,
        alt: `${siteConfig.brand.name}, ${siteConfig.brand.titleSuffix}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.hero.title,
    description: siteDescription,
    images: [siteConfig.images.heroLawyer],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "legal",
};

export const viewport: Viewport = {
  themeColor: "#06101E",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${archivo.variable} ${michroma.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}if(window.location.hash){history.replaceState(null,'',window.location.pathname+window.location.search);}window.scrollTo(0,0);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('gsap-preload');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh bg-navy-950 font-sans text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
