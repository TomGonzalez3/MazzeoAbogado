"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { GsapPageChoreography } from "@/components/motion/GsapPageChoreography";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PracticeAreasSection } from "@/components/sections/PracticeAreasSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { siteConfig, type PracticeAreaId } from "@/data/site-config";

export function LandingPageClient() {
  const [selectedArea, setSelectedArea] = useState<PracticeAreaId | "otra">(
    "transito",
  );

  const showTestimonials =
    siteConfig.testimonials.enabled && siteConfig.testimonials.items.length > 0;

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <ScrollProgressBar />
        <GsapPageChoreography>
          <div className="min-h-dvh bg-ivory-50 text-ink-900">
            <Navbar />
            <main>
              <HeroSection />

              {siteConfig.sections.trustBar ? <TrustBar /> : null}

              <PracticeAreasSection
                onSelectArea={(areaId) => setSelectedArea(areaId)}
              />

              {siteConfig.sections.fullProcess ? <ProcessSection /> : null}

              <AboutSection />

              {showTestimonials ? (
                <section
                  aria-labelledby="testimonials-heading"
                  className="scroll-mt-20 border-t border-ivory-200 bg-ivory-50 py-20 lg:py-28"
                >
                  <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div data-gsap="reveal-up" className="max-w-2xl">
                      <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold-700 uppercase">
                        <span
                          aria-hidden="true"
                          data-gsap="gold-line"
                          className="h-px w-8 bg-gold-500"
                        />
                        Testimonios
                      </p>
                      <h2
                        id="testimonials-heading"
                        className="mt-4 font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-navy-900 text-balance sm:text-4xl lg:text-[2.75rem]"
                      >
                        {siteConfig.testimonials.title}
                      </h2>
                    </div>

                    <div
                      data-gsap="stagger-group"
                      className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                    >
                      {siteConfig.testimonials.items.map((item) => (
                        <figure
                          key={item.id}
                          data-gsap="stagger-item"
                          className="flex flex-col justify-between rounded-2xl border border-ivory-200 bg-white p-6 shadow-sm sm:p-7"
                        >
                          <blockquote className="text-sm leading-relaxed text-ink-600">
                            “{item.quote}”
                          </blockquote>
                          <figcaption className="mt-6 border-t border-ivory-200 pt-4">
                            <p className="font-serif text-lg font-semibold text-navy-900">
                              {item.name}
                            </p>
                            <p className="text-xs font-semibold tracking-[0.14em] text-gold-700 uppercase">
                              {item.caseType}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </section>
              ) : null}

              {siteConfig.sections.fullFaq ? <FaqSection /> : null}

              <ContactSection
                selectedArea={selectedArea}
                onAreaChange={setSelectedArea}
              />
            </main>
            <Footer />
            <WhatsAppFloat />
          </div>
        </GsapPageChoreography>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
