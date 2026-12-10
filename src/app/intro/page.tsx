import type { Metadata } from "next";

import { MutterIntro } from "@/components/intro/MutterIntro";

export const metadata: Metadata = {
  title: {
    absolute: "Ezequiel Mazzeo",
  },
  description: "Presentación del sitio del Dr. Ezequiel Mazzeo.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function IntroPage() {
  return <MutterIntro />;
}
