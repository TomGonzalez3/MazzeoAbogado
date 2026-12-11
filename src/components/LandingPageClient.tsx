"use client";

import { useCallback, useState } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { GsapPageChoreography } from "@/components/motion/GsapPageChoreography";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CoverageSection } from "@/components/sections/CoverageSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PracticeAreasSection } from "@/components/sections/PracticeAreasSection";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { MutterIntro } from "@/components/intro/MutterIntro";
import { siteConfig, type PracticeAreaId } from "@/data/site-config";

export function LandingPageClient() {
  const [introStage, setIntroStage] = useState<"active" | "leaving" | "done">(
    "active",
  );
  const [selectedArea, setSelectedArea] = useState<PracticeAreaId | "otra">(
    "transito",
  );
  const startIntroLeave = useCallback(() => setIntroStage("leaving"), []);
  const finishIntro = useCallback(() => setIntroStage("done"), []);
  const isIntroBlocking = introStage === "active";

  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <GsapPageChoreography introActive={isIntroBlocking}>
        <div
          aria-hidden={isIntroBlocking}
          className="min-h-dvh bg-white text-ink-900"
          inert={isIntroBlocking}
        >
            <Navbar />
            <main>
              <HeroSection />
              <AboutSection />
              <PracticeAreasSection
                onSelectArea={(areaId) => setSelectedArea(areaId)}
              />
              {siteConfig.sections.coverage ? <CoverageSection /> : null}
              <FaqSection />
              <ContactSection
                selectedArea={selectedArea}
                onAreaChange={setSelectedArea}
              />
            </main>
            <Footer />
            <WhatsAppFloat />
          </div>
          {introStage !== "done" ? (
            <MutterIntro
              onLeaveStart={startIntroLeave}
              onComplete={finishIntro}
            />
          ) : null}
        </GsapPageChoreography>
      </SmoothScrollProvider>
  );
}
