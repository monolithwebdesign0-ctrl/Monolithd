import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Search } from "lucide-react";
import {
  GOOGLE_SEARCH_SHOWCASE_IMAGE,
  STUDIO_CONTACT,
  STUDIO_EMERALD_WAVES_IMAGE,
  WHATSAPP_ICON_IMAGE,
} from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import { FluidWaveLayer } from "./FluidWaveLayer";
import { ForestArcBackdrop } from "./ForestArcBackdrop";
import { ParticleField } from "./ParticleField";

interface FinalCtaSectionProps {
  copy: LocalizedContent["finalCta"];
  onGoToEmailForm: () => void;
}

export function FinalCtaSection({ copy, onGoToEmailForm }: FinalCtaSectionProps) {
  const reduceMotion = useReducedMotion();
  const whatsappHref = `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
    copy.whatsappPrefill,
  )}`;

  return (
    <section
      aria-label={copy.eyebrow}
      className="relative overflow-hidden forest-grain bg-[#071F18] border-t border-white/10 text-white py-16 md:py-24"
    >
      <img
        src={STUDIO_EMERALD_WAVES_IMAGE}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.16] mix-blend-screen"
        referrerPolicy="no-referrer"
      />
      <ForestArcBackdrop variant="cta" />
      <FluidWaveLayer
        idPrefix="final-cta-wave"
        opacity={0.34}
        className="absolute inset-x-0 bottom-0 h-56"
      />
      <ParticleField density={18} />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Conversion Buttons */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A3AE8E] mb-3">
              {copy.eyebrow}
            </p>

            <h2 className="font-display font-bold text-gradient-emerald text-[clamp(1.95rem,3.9vw,3.15rem)] leading-[1.08] tracking-[-0.025em] text-balance">
              {copy.heading}
            </h2>

            <p className="mt-5 text-sm sm:text-base text-white/80 leading-[1.7] max-w-xl">
              {copy.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                {...(reduceMotion
                  ? {}
                  : {
                      whileHover: { scale: 1.02 },
                      whileTap: { scale: 0.96 },
                    })}
                className="btn-obsidian-glow inline-flex items-center justify-center gap-3 min-h-[54px] px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white p-1 shrink-0 shadow-xs">
                  <img
                    src={WHATSAPP_ICON_IMAGE}
                    alt=""
                    width={18}
                    height={18}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span>{copy.primaryButton}</span>
              </motion.a>

              <button
                type="button"
                onClick={onGoToEmailForm}
                className="inline-flex items-center gap-1.5 min-h-[48px] px-4 py-2 rounded-xl text-sm sm:text-base font-medium text-white/85 hover:text-white underline underline-offset-4 decoration-white/35 hover:decoration-[#1AA383] transition-colors cursor-pointer"
              >
                <span>{copy.secondaryLink}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right: Google Search Showcase Visual */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-[#051812]/80 p-3 sm:p-4 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.68)]">
              <div className="flex items-center justify-between gap-3 px-2.5 pb-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3.5 py-1 text-[11px] font-medium text-white/75 truncate">
                  <Search className="w-3 h-3 text-[#1AA383] shrink-0" aria-hidden="true" />
                  <span className="truncate">google.com · Pesquisa orgânica</span>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={GOOGLE_SEARCH_SHOWCASE_IMAGE}
                  alt={copy.searchCaption}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p className="mt-3 px-1.5 text-xs sm:text-sm text-[#A3AE8E] leading-relaxed">
                {copy.searchCaption}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
