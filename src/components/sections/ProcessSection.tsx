"use client";

import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, siteConfig } from "@/data/site-config";

const WHATSAPP_PROCESS_PREFILL =
  "Hola Dr. Mazzeo, quisiera agendar una primera evaluación de mi caso.";

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="relative scroll-mt-20 overflow-hidden border-y border-gold-500/20 bg-navy-900 py-20 text-ivory-50 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,169,110,0.14),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-gold-500 uppercase">
            Cómo trabajamos
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold tracking-[-0.01em] text-ivory-50 text-balance sm:text-4xl lg:text-[2.75rem]">
            Un camino claro desde la primera consulta
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-6 block h-px w-16 bg-gold-500/70"
          />
          <p className="mt-6 text-sm leading-relaxed text-ivory-100/75 sm:text-base">
            Sin tecnicismos ni pasos improvisados: te explico qué sigue en cada
            instancia, qué necesito de tu parte y en qué plazos, con atención
            directa en CABA y Provincia de Buenos Aires.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-14 hidden h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent md:block"
          />

          {siteConfig.processSteps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
              className="relative z-10 rounded-2xl border border-gold-500/20 bg-navy-800/60 p-7 lg:p-8"
            >
              <span className="block font-serif text-4xl leading-none text-gold-500 lg:text-5xl">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ivory-50">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory-100/80">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:mt-14">
          <a
            href="#contacto"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-900 transition-colors duration-300 hover:bg-gold-200 focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
          >
            Agendar primera evaluación
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-gold-500 transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5"
                strokeWidth={2}
              />
            </span>
          </a>
          <a
            href={buildWhatsAppUrl(WHATSAPP_PROCESS_PREFILL)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-50/15 px-6 py-3.5 text-sm font-medium text-ivory-100 transition-colors duration-300 hover:border-gold-500/50 hover:text-ivory-50 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 focus-visible:outline-none"
          >
            <MessageCircle
              aria-hidden="true"
              strokeWidth={1.8}
              className="h-4 w-4 text-gold-500"
            />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
