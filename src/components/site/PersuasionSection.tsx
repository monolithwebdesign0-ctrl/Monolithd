import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { PERSUASION_GOOGLE_HAND_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface PersuasionSectionProps {
  copy: LocalizedContent["persuasion"];
  onStartProject: () => void;
}

export function PersuasionSection({ copy, onStartProject }: PersuasionSectionProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -18]);

  return (
    <section
      ref={sectionRef}
      id="why-website"
      className="scroll-mt-20 relative overflow-hidden bg-[#F4F5F1] text-[#071F18] py-16 md:py-26 paper-grain"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(26,163,131,0.18) 0%, rgba(163,174,142,0.1) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Hand holding phone with Google search ranking #1 competitor above others */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              style={{ y: parallaxY }}
              className="relative rounded-3xl overflow-hidden shadow-[0_28px_60px_-24px_rgba(7,31,24,0.38)]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#071F18]">
                <img
                  src={PERSUASION_GOOGLE_HAND_IMAGE}
                  alt="Mão segurando celular com pesquisa no Google aberta mostrando empresa concorrente em primeiro lugar acima das demais"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071F18]/40 to-transparent"
              />
            </motion.div>
          </motion.div>

          {/* Right: Open Editorial Statements */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.08em] text-[#0F6E54] mb-2.5">
              {copy.eyebrow}
            </p>

            <h2 className="font-display font-bold text-[clamp(2rem,4.1vw,3.3rem)] leading-[1.06] tracking-tight text-balance">
              {copy.headingSegments.map((seg, idx) => (
                <span
                  key={idx}
                  className={seg.highlight ? "text-gradient-emerald-light-bg" : "text-[#071F18]"}
                >
                  {seg.text}
                </span>
              ))}
            </h2>

            <p className="mt-4 text-[15px] sm:text-base md:text-[17px] text-[#071F18]/78 leading-[1.72] max-w-2xl">
              {copy.lead}
            </p>

            <div className="mt-7 border-t border-[#071F18]/12">
              {copy.statements.map((stmt, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={stmt.index}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`relative w-full text-left py-4 sm:py-5 border-b border-[#071F18]/12 transition-colors duration-200 cursor-pointer ${
                      isSelected ? "pl-5 sm:pl-6" : "pl-2 hover:pl-4"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="persuasion-active-bar"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        aria-hidden="true"
                        className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-[#14906F]"
                      />
                    )}

                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`font-display font-bold text-xl sm:text-2xl tracking-tight tabular-nums shrink-0 transition-colors ${
                          isSelected ? "text-[#14906F]" : "text-[#071F18]/35"
                        }`}
                      >
                        {stmt.index}
                      </span>

                      <div className="min-w-0">
                        <h3
                          className={`font-display font-semibold text-lg sm:text-xl tracking-tight transition-colors ${
                            isSelected ? "text-[#071F18]" : "text-[#071F18]/75"
                          }`}
                        >
                          {stmt.title}
                        </h3>
                        <p
                          className={`mt-1.5 text-sm sm:text-[15px] leading-[1.68] transition-colors ${
                            isSelected ? "text-[#071F18]/85" : "text-[#071F18]/62"
                          }`}
                        >
                          {stmt.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="font-semibold text-sm sm:text-base text-[#071F18] max-w-md">
                {copy.closingCtaText}
              </p>
              <button
                type="button"
                onClick={onStartProject}
                className="btn-obsidian-glow group inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.closingCtaButton}</span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#1AA383] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
