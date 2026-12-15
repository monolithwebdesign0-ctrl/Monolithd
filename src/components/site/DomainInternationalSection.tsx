import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Globe, Lock } from "lucide-react";
import { DOMAIN_GLOBE_SCENE_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface DomainInternationalSectionProps {
  copy: LocalizedContent["domain"];
}

const DOMAIN_EXAMPLES = [
  { label: ".com.br", host: "seunegocio.com.br", region: "Brasil" },
  { label: ".pt", host: "oseunegocio.pt", region: "Portugal" },
  { label: ".com", host: "yourbusiness.com", region: "Global" },
] as const;

export function DomainInternationalSection({ copy }: DomainInternationalSectionProps) {
  const reduceMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentExample = DOMAIN_EXAMPLES[selectedIdx] ?? DOMAIN_EXAMPLES[0];

  return (
    <section
      id="domain"
      className="scroll-mt-20 bg-[#F4F5F1] text-[#071F18] py-16 md:py-24 paper-grain"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy + Visual Globe Artwork */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6E54] mb-2.5">
                {copy.eyebrow}
              </p>
              <h2 className="font-display font-bold text-gradient-emerald-light-bg text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.08] tracking-[-0.025em] text-balance">
                {copy.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#071F18]/78 leading-[1.7]">
                {copy.body}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#071F18]/10 bg-[#061A14] shadow-[0_22px_54px_-22px_rgba(7,31,24,0.38)]">
              <img
                src={DOMAIN_GLOBE_SCENE_IMAGE}
                alt="Globo esmeralda 3D representando domínios profissionais .com.br, .pt e .com"
                width={1200}
                height={800}
                loading="lazy"
                className="w-full h-44 sm:h-52 object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right: Interactive Browser Address Bar Mockup + 3-Item List */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl border border-[#071F18]/10 bg-white p-6 sm:p-8 shadow-xs"
          >
            <p className="text-xs font-medium text-[#071F18]/60 mb-3">{copy.browserLabel}</p>

            {/* Browser Chrome Mockup */}
            <div className="rounded-xl border border-[#071F18]/12 bg-[#F4F5F1] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#071F18]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#071F18]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#071F18]/20" />
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-white p-1 border border-[#071F18]/8">
                  {DOMAIN_EXAMPLES.map((ex, idx) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      aria-pressed={idx === selectedIdx}
                      className={`min-h-[30px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        idx === selectedIdx
                          ? "bg-[#071F18] text-white"
                          : "text-[#071F18]/70 hover:text-[#071F18]"
                      }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-lg bg-white border border-[#071F18]/10 px-3.5 py-2.5">
                <Lock className="w-4 h-4 text-[#0F6E54] shrink-0" aria-hidden="true" />
                <span className="text-sm sm:text-base font-medium text-[#071F18] truncate">
                  <span className="text-[#071F18]/45">https://</span>
                  {currentExample.host}
                </span>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {copy.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#071F18]/85"
                >
                  <Check className="w-4 h-4 mt-1 shrink-0 text-[#0F6E54]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* International Service Banner */}
        <div className="mt-8 rounded-2xl border border-[#071F18]/10 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071F18] text-[#1AA383]">
              <Globe className="w-5 h-5" aria-hidden="true" />
            </span>
            <p className="text-sm sm:text-base font-medium text-[#071F18]">
              {copy.internationalText}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-[#0F6E54] shrink-0">
            {copy.regions.map((region, idx) => (
              <React.Fragment key={region}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#071F18]/30">
                    ·
                  </span>
                )}
                <span>{region}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
