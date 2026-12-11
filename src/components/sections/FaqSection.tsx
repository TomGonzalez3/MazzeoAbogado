"use client";

import { useEffect, useRef } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { siteConfig } from "@/data/site-config";
import { dispatchLayoutChange } from "@/lib/gsap";

export function FaqSection() {
  const layoutTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (layoutTimerRef.current !== null) {
        window.clearTimeout(layoutTimerRef.current);
      }
    };
  }, []);

  function handleAccordionChange() {
    if (layoutTimerRef.current !== null) {
      window.clearTimeout(layoutTimerRef.current);
    }
    layoutTimerRef.current = window.setTimeout(() => {
      layoutTimerRef.current = null;
      dispatchLayoutChange();
    }, 260);
  }

  return (
    <section
      id="preguntas"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 bg-white py-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div data-gsap="reveal-up" className="mx-auto max-w-2xl text-center">
          <div className="overflow-hidden pb-[0.08em]">
            <h2
              id="faq-heading"
              data-gsap="mask-reveal"
              className="font-display-boca text-4xl leading-[1.05] tracking-[-0.02em] text-navy-900 text-balance sm:text-5xl lg:text-[3.5rem]"
            >
              Preguntas frecuentes
            </h2>
          </div>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          onValueChange={handleAccordionChange}
          data-gsap="stagger-group"
          className="mx-auto mt-8 max-w-3xl border-t border-[#DCE3ED] lg:mt-12"
        >
          {siteConfig.faqs.map((faq) => (
            <Accordion.Item
              key={faq.id}
              value={faq.id}
              data-gsap="stagger-item"
              className="border-b border-[#DCE3ED]"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-11 w-full touch-manipulation items-start justify-between gap-6 py-5 text-left transition-colors duration-200 focus-visible:outline-none sm:py-7">
                  <span className="font-subhead-boca text-lg leading-snug font-semibold text-navy-900 transition-colors duration-[400ms] ease-[cubic-bezier(0.66,0.01,0.18,1)] group-hover:text-[#8A6A3C] sm:text-xl lg:text-[1.35rem]">
                    {faq.question}
                  </span>

                  <span className="mt-1 shrink-0">
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-4 text-[#8A6A3C] transition-transform duration-300 ease-out group-data-[state=open]:rotate-45"
                    />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[faq-accordion-up_180ms_ease-out] data-[state=open]:animate-[faq-accordion-down_220ms_ease-out] motion-reduce:animate-none">
                <p className="max-w-2xl pr-8 pb-6 text-[15px] leading-relaxed text-[#4A5568] sm:pb-7 sm:text-[0.95rem]">
                  {faq.answer}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        <div
          aria-hidden="true"
          data-boca-seam
          className="relative mt-10 h-px w-full bg-[#DCE3ED] lg:mt-14"
        >
          <span className="absolute top-0 left-0 h-[3px] w-16 -translate-y-px bg-gold-500/70" />
        </div>
      </div>
    </section>
  );
}
