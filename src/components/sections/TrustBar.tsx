"use client";

import type { LucideIcon } from "lucide-react";
import { Clock, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { motion } from "motion/react";

import { siteConfig, type TrustPillarIcon } from "@/data/site-config";
import { cn } from "@/lib/utils";

const TRUST_ICONS: Record<TrustPillarIcon, LucideIcon> = {
  "map-pin": MapPin,
  "user-check": UserCheck,
  clock: Clock,
  "shield-check": ShieldCheck,
};

export function TrustBar() {
  return (
    <section
      aria-label="Pilares del estudio"
      className="border-y border-ivory-200 bg-ivory-50"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-ivory-200 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {siteConfig.trustPillars.map((pillar, index) => {
            const Icon = TRUST_ICONS[pillar.iconName];

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "flex items-start gap-4 py-6 md:py-7 lg:px-7 lg:py-8",
                  index % 2 === 0 ? "md:pl-0 md:pr-6" : "md:pl-6 md:pr-0",
                  index % 2 === 1 && "md:border-l md:border-ivory-200 lg:border-l-0",
                  index >= 2 && "md:border-t md:border-ivory-200 lg:border-t-0",
                  index === 0 && "lg:pl-0",
                  index === siteConfig.trustPillars.length - 1 && "lg:pr-0",
                )}
              >
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/15 ring-1 ring-gold-500/25">
                  <Icon
                    className="h-5 w-5 text-gold-600"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[0.95rem] leading-snug font-semibold text-navy-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
