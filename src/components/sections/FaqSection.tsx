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
    dispatchLayoutChange();
    window.requestAnimationFrame(() => dispatchLayoutChange());

    if (layoutTimerRef.current !== null) {
      window.clearTimeout(layoutTimerRef.current);
    }
    layoutTimerRef.current = window.setTimeout(() => {
      layoutTimerRef.current = null;
      dispatchLayoutChange();
    }, 300);
  }

  return (
    <section
      id="preguntas"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-ivory-50 py-12 lg:py-24"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-4 text-center font-serif text-[5.5rem] leading-none text-navy-900/[0.035] select-none sm:top-6 sm:text-[7rem] lg:text-[8.5rem]"
      >
        CONSULTAS
      </p>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div data-gsap="reveal-up" className="mx-auto max-w-2xl text-center">
          <div className="overflow-hidden pb-[0.08em]">
            <h2
              id="faq-heading"
              data-gsap="mask-reveal"
              className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.02em] text-navy-900 text-balance sm:text-5xl lg:text-[3.5rem]"
            >
              Preguntas <span className="italic text-gold-500">frecuentes</span>
            </h2>
          </div>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          onValueChange={handleAccordionChange}
          data-gsap="stagger-group"
          className="mx-auto mt-8 max-w-3xl border-t border-navy-900/12 lg:mt-12"
        >
          {siteConfig.faqs.map((faq) => (
            <Accordion.Item
              key={faq.id}
              value={faq.id}
              data-gsap="stagger-item"
              className="border-b border-navy-900/12"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-11 w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-300 hover:text-gold-700 focus-visible:text-gold-700 focus-visible:outline-none sm:py-7">
                  <span className="font-serif text-lg leading-snug font-normal text-navy-900 transition-colors duration-300 group-hover:text-gold-700 sm:text-xl lg:text-[1.35rem]">
                    {faq.question}
                  </span>

                  <span className="mt-1 shrink-0">
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-4 text-gold-600 transition-transform duration-300 ease-out group-data-[state=open]:rotate-45"
                    />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[faq-accordion-up_240ms_ease-out] data-[state=open]:animate-[faq-accordion-down_300ms_ease-out] motion-reduce:animate-none">
                <p className="max-w-2xl pr-8 pb-6 text-[15px] leading-relaxed text-ink-600 sm:pb-7 sm:text-[0.95rem]">
                  {faq.answer}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
