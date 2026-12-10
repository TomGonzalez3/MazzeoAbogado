"use client";

import { useEffect, useRef } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";
import { dispatchLayoutChange } from "@/lib/gsap";

export function FaqSection() {
  const layoutTimerRef = useRef<number | null>(null);
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.hero.primaryWhatsappPrefill,
  );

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
    }, 340);
  }

  return (
    <section
      id="preguntas"
      className="scroll-mt-20 border-y border-ivory-200/80 bg-ivory-100 py-20 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:px-10">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-gsap="reveal-up">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold-700 uppercase">
              <span
                aria-hidden="true"
                data-gsap="gold-line"
                className="h-px w-8 bg-gold-500"
              />
              Preguntas frecuentes
            </p>

            <h2 className="mt-4 max-w-md font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.01em] text-navy-900 text-balance sm:text-4xl lg:text-[2.75rem]">
              Despejá tus dudas antes de consultar
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-600 sm:text-base">
              Cada caso se analiza de forma particular, con la documentación a
              la vista y un diagnóstico honesto desde la primera conversación.
              Si tu situación no aparece entre estas preguntas, escribinos: la
              respondemos sin vueltas.
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-ivory-50 shadow-sm transition-colors hover:bg-navy-800 focus-visible:ring-2 focus-visible:ring-gold-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100 focus-visible:outline-none"
            >
              <MessageCircle
                className="size-4 text-gold-500"
                aria-hidden="true"
              />
              Hacer mi consulta por WhatsApp
              <ArrowUpRight
                className="size-4 text-gold-200 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          onValueChange={handleAccordionChange}
          data-gsap="stagger-group"
          className="border-t border-ivory-200"
        >
          {siteConfig.faqs.map((faq, index) => (
            <Accordion.Item
              key={faq.id}
              value={faq.id}
              data-gsap="stagger-item"
              className="border-b border-ivory-200"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-gold-600 focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory-100 focus-visible:outline-none">
                  <span className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 font-serif text-sm font-semibold text-gold-700"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-lg leading-snug font-semibold text-navy-900 sm:text-xl">
                      {faq.question}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-ivory-200 bg-ivory-50 text-navy-950 transition-colors group-hover:border-gold-500/60 group-data-[state=open]:border-navy-950 group-data-[state=open]:bg-navy-950 group-data-[state=open]:text-gold-500"
                  >
                    <Plus className="size-4 transition-transform duration-300 ease-out group-data-[state=open]:rotate-45" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[faq-accordion-up_240ms_ease-out] data-[state=open]:animate-[faq-accordion-down_300ms_ease-out] motion-reduce:animate-none">
                <div className="pr-2 pb-7 pl-8 text-sm leading-relaxed text-ink-600 sm:pr-10 sm:pl-9">
                  {faq.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
