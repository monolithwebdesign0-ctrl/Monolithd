import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { FAQ_SCENE_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface FaqSectionProps {
  copy: LocalizedContent["faq"];
}

export function FaqSection({ copy }: FaqSectionProps) {
  const reduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 relative overflow-hidden forest-grain bg-[#0B2B20] text-white py-16 md:py-24"
    >
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header + Editorial Visual Scene */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 space-y-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#A3AE8E] mb-2.5">
                {copy.eyebrow}
              </p>
              <h2 className="font-display font-bold text-gradient-emerald text-[clamp(1.95rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.025em] text-balance">
                {copy.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/78 leading-[1.7]">
                {copy.conversionLine}
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-[0_24px_60px_-22px_rgba(0,0,0,0.55)] bg-[#061A14]">
              <img
                src={FAQ_SCENE_IMAGE}
                alt="Monólitos em vidro esmeralda sobre onda luminosa representando clareza e transparência"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Accessible High-Legibility Accordion (Outfit Sans, spacious size) */}
          <div className="lg:col-span-8 border-t border-white/14">
            {copy.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`relative border-b border-white/14 transition-colors duration-200 ${
                    isOpen ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  {isOpen && (
                    <motion.span
                      layoutId="faq-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#1AA383]"
                    />
                  )}

                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[68px] pl-5 pr-4 sm:pl-6 sm:pr-5 py-5 flex items-center justify-between gap-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383]"
                  >
                    <span className="font-sans font-medium text-lg sm:text-[1.28rem] text-white leading-snug tracking-normal">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#A3AE8E] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1AA383]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-5 pr-4 sm:pl-6 sm:pr-8 pb-6 pt-1 text-base sm:text-[17px] text-white/80 leading-[1.72]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
