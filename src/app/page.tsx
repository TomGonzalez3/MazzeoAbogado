import { LandingPageClient } from "@/components/LandingPageClient";
import { buildStructuredDataGraph, serializeJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildStructuredDataGraph()),
        }}
      />
      <LandingPageClient />
    </>
  );
}
