import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { CAPABILITIES_ART_IMAGE, STUDIO_CONTACT, WHATSAPP_ICON_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import type { Language } from "@/utils/contactValidation";
import { FluidWaveLayer } from "./FluidWaveLayer";

interface PackagesSectionProps {
  lang: Language;
  copy: LocalizedContent["capabilities"];
  onRequestCustomQuote: () => void;
}

export function PackagesSection({ lang, copy, onRequestCustomQuote }: PackagesSectionProps) {
  const reduceMotion = useReducedMotion();

  const buildDirectWhatsAppUrl = () => {
    const baseText =
      lang === "pt-pt"
        ? "Olá Monolith Design! Vi o que o site pode incluir e quero pedir um orçamento."
        : lang === "pt"
          ? "Olá Monolith Design! Vi o que o site pode incluir e quero pedir um orçamento."
          : "Hello Monolith Design! I saw what a website can include and would like to request a quote.";

    return `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(baseText)}`;
  };

  return (
    <section
      id="packages"
      className="scroll-mt-20 relative overflow-hidden forest-grain bg-[#071F18] text-white py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(20,144,111,0.22),transparent_62%)]"
      />
      <FluidWaveLayer
        idPrefix="capabilities-wave"
        opacity={0.36}
        className="absolute inset-x-0 bottom-0 h-56"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header & Starting Price Note */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A3AE8E] mb-2.5">
              {copy.eyebrow}
            </p>
            <h2 className="font-display font-bold text-gradient-emerald text-[clamp(2rem,4vw,3.15rem)] leading-[1.08] tracking-[-0.025em] text-balance">
              {copy.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/78 leading-[1.7]">{copy.intro}</p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:max-w-md border-l-2 border-[#1AA383] pl-5 py-1"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1AA383]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.priceRuleBadge}</span>
            </div>
            <p className="mt-2 text-sm sm:text-base text-white/82 leading-relaxed">
              {copy.priceRuleText}
            </p>
          </motion.div>
        </div>

        {/* Visual Showcase Artwork + Pure Scannable Capabilities List (NO checkboxes / budget picker) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Generated 3D Emerald Laptop Showcase Composition */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
              <div className="aspect-square w-full overflow-hidden bg-[#051712]">
                <img
                  src={CAPABILITIES_ART_IMAGE}
                  alt="Visual 3D mostrando notebook com site profissional, Google Maps, avaliações e contato pelo WhatsApp"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(7,31,24,0.45),transparent_55%)]"
              />
            </div>
          </motion.div>

          {/* Right: Clean Structured Capabilities Overview */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {copy.items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: reduceMotion ? 0 : idx * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-t border-white/12 pt-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1AA383]/20 text-[#1AA383]"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display font-semibold text-base sm:text-lg text-white leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-white/74 leading-relaxed">{item.detail}</p>
                      <span className="mt-1.5 inline-block text-xs font-medium text-[#A3AE8E]">
                        {item.impact}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-9 pt-6 border-t border-white/12 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestCustomQuote}
                className="btn-obsidian-glow group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-2xl text-sm font-bold cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{copy.ctaButton}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#2AD1A8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={buildDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-2xl border border-white/18 bg-[#051712]/70 hover:bg-[#0B2B20] hover:border-[#1AA383]/60 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white p-1 shrink-0">
                  <img
                    src={WHATSAPP_ICON_IMAGE}
                    alt=""
                    width={16}
                    height={16}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>{copy.whatsappDirectButton}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
