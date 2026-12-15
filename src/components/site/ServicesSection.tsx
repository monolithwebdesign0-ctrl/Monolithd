import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Globe, Layers, Palette, Share2, Wrench } from "lucide-react";
import { STUDIO_EMERALD_WAVES_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import { buildServiceWhatsAppUrl, type Language } from "@/utils/contactValidation";
import { FluidWaveLayer } from "./FluidWaveLayer";

interface ServicesSectionProps {
  lang: Language;
  copy: LocalizedContent["services"];
}

const SERVICE_ICONS = {
  sites: Layers,
  social: Share2,
  maintenance: Wrench,
  domain: Globe,
  art: Palette,
} as const;

export function ServicesSection({ lang, copy }: ServicesSectionProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="services"
      className="scroll-mt-20 relative overflow-hidden forest-grain bg-[#051712] text-white py-16 md:py-26 border-t border-white/10"
    >
      {/* Atmospheric 3D glass wave backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={STUDIO_EMERALD_WAVES_IMAGE}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-bottom opacity-22 mix-blend-lighten"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Flowing liquid emerald horizon & fluid wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[1100px] h-[380px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(26,163,131,0.34) 0%, rgba(163,174,142,0.14) 40%, transparent 72%)",
          filter: "blur(32px)",
        }}
      />
      <FluidWaveLayer
        idPrefix="services-liquid"
        opacity={0.46}
        className="absolute inset-x-0 bottom-0 h-56 md:h-72"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#A3AE8E] mb-2.5">
              {copy.eyebrow}
            </p>
            <h2 className="font-display font-bold text-white text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.05] tracking-tight text-balance">
              <span className="text-gradient-emerald">{copy.heading}</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base font-medium text-white/75 max-w-sm">
            {copy.conversionLine}
          </p>
        </motion.div>

        {/* Desktop: Horizontal Kinetic Expanding Vertical Blades */}
        <div
          className="hidden md:flex items-stretch gap-2.5 lg:gap-3 mt-12 h-[420px]"
          role="tablist"
          aria-label={copy.heading}
        >
          {copy.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id];
            const isActive = activeIndex === idx;
            const whatsappHref = buildServiceWhatsAppUrl(service.whatsappTopic, lang);

            return (
              <div
                key={service.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                style={{ flexGrow: isActive ? 3.5 : 0.68, flexBasis: 0 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-[flex-grow,background,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383] ${
                  isActive
                    ? "border border-[#1AA383]/50 bg-[radial-gradient(ellipse_at_bottom_right,rgba(26,163,131,0.28),rgba(11,43,32,0.92)_58%,rgba(5,23,18,0.98)_100%)] shadow-[0_24px_60px_-24px_rgba(26,163,131,0.5)]"
                    : "border border-white/10 bg-[#08221A]/75 hover:border-white/25 hover:bg-[#0B2B20]/85"
                }`}
              >
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#1AA383] to-transparent"
                  />
                )}

                {!isActive ? (
                  <div className="h-full w-full flex flex-col items-center justify-between py-6 px-2 select-none">
                    <span className="font-display font-bold text-base tracking-wider text-[#A3AE8E] tabular-nums">
                      {service.index}
                    </span>

                    <div className="flex-1 flex items-center justify-center overflow-hidden my-3">
                      <span
                        className="font-display font-semibold text-base tracking-[0.02em] text-white/82 group-hover:text-white whitespace-nowrap transition-colors"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        {service.title}
                      </span>
                    </div>

                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-[#1AA383] group-hover:bg-[#1AA383]/15 transition-colors">
                      <Icon className="w-4.5 h-4.5 stroke-[1.7]" aria-hidden="true" />
                    </span>
                  </div>
                ) : (
                  <motion.div
                    key={`panel-${service.id}`}
                    initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full p-8 lg:p-10 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1AA383]/15 border border-[#1AA383]/35 text-[#1AA383]">
                          <Icon className="w-5 h-5 stroke-[1.7]" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium tracking-[0.08em] text-[#A3AE8E]">
                          {copy.eyebrow} · {service.index}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className="font-display font-bold text-4xl leading-none text-white/12 select-none tabular-nums"
                      >
                        {service.index}
                      </span>
                    </div>

                    <div className="my-auto max-w-xl py-4">
                      <h3 className="font-display font-bold text-2xl lg:text-[2.1rem] leading-[1.12] text-white tracking-tight">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-[15px] lg:text-base text-white/82 leading-[1.72]">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/12 flex items-center justify-between gap-4">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn-gradient-flow inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <span>{copy.cardCta}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile: Compact Interactive Accordion */}
        <div className="md:hidden mt-8 space-y-2.5">
          {copy.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id];
            const isActive = activeIndex === idx;
            const whatsappHref = buildServiceWhatsAppUrl(service.whatsappTopic, lang);

            return (
              <div
                key={service.id}
                className={`rounded-2xl overflow-hidden transition-colors duration-300 ${
                  isActive
                    ? "border border-[#1AA383]/50 bg-[linear-gradient(145deg,#0B2B20,#051712)]"
                    : "border border-white/10 bg-[#08221A]/75"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-display font-bold text-sm tabular-nums shrink-0 ${
                        isActive ? "text-[#1AA383]" : "text-[#A3AE8E]"
                      }`}
                    >
                      {service.index}
                    </span>
                    <span className="font-display font-semibold text-base text-white truncate">
                      {service.title}
                    </span>
                  </div>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${isActive ? "text-[#1AA383]" : "text-white/55"}`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1">
                        <p className="text-sm text-white/80 leading-[1.68]">
                          {service.description}
                        </p>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gradient-flow mt-4 inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full text-sm font-bold"
                        >
                          <span>{copy.cardCta}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
