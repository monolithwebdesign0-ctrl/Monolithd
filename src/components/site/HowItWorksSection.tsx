import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROCESS_DOMAIN_SCENE_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import { FluidWaveLayer } from "./FluidWaveLayer";

interface HowItWorksSectionProps {
  copy: LocalizedContent["process"];
}

export function HowItWorksSection({ copy }: HowItWorksSectionProps) {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % copy.steps.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [copy.steps.length, paused, reduceMotion]);

  const currentStep = copy.steps[activeStep] ?? copy.steps[0];

  return (
    <section
      id="process"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="scroll-mt-20 relative overflow-hidden forest-grain bg-[#0B2B20] text-white py-16 md:py-26"
    >
      <FluidWaveLayer
        idPrefix="process-flow"
        opacity={0.36}
        className="absolute inset-x-0 bottom-0 h-56"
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

          <div className="max-w-sm">
            <p className="text-sm sm:text-base font-medium text-white/82">{copy.conversionLine}</p>
            <p className="mt-1 text-xs text-[#A3AE8E]">{copy.routeHint}</p>
          </div>
        </motion.div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Vertical Connected Route Track */}
          <div className="lg:col-span-6 relative pl-6 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-6 bottom-6 w-[2px] bg-white/12 rounded-full"
            />

            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ height: `${Math.max(18, ((activeStep + 1) / copy.steps.length) * 100)}%` }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-3 sm:left-4 top-6 w-[2px] max-h-[calc(100%-3rem)] rounded-full bg-gradient-to-b from-[#1AA383] via-[#2AD1A8] to-[#A3AE8E] shadow-[0_0_16px_rgba(26,163,131,0.8)]"
            />

            <div className="space-y-2">
              {copy.steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isVisited = idx <= activeStep;

                return (
                  <button
                    key={step.index}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveStep(idx);
                    }}
                    aria-current={isActive ? "step" : undefined}
                    className={`relative w-full text-left rounded-2xl px-4 sm:px-6 py-4 transition-all duration-300 cursor-pointer ${
                      isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] sm:-left-[26px] top-5 flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-[#1AA383] scale-125 ring-4 ring-[#1AA383]/30 shadow-[0_0_16px_rgba(26,163,131,0.8)]"
                          : isVisited
                            ? "bg-[#0F6E54] border border-[#1AA383]"
                            : "bg-[#071F18] border border-white/25"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-[#051712]" : "bg-white/70"
                        }`}
                      />
                    </span>

                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`font-display font-bold text-lg tracking-tight tabular-nums shrink-0 ${
                          isActive ? "text-[#1AA383]" : "text-white/45"
                        }`}
                      >
                        {step.index}
                      </span>

                      <div className="min-w-0">
                        <h3
                          className={`font-display font-semibold text-lg sm:text-xl tracking-tight transition-colors ${
                            isActive ? "text-white" : "text-white/70"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                              transition={{ duration: reduceMotion ? 0 : 0.25 }}
                              className="overflow-hidden mt-1.5 text-sm sm:text-[15px] text-white/80 leading-[1.68]"
                            >
                              {step.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial 3D Google & Live Domain Photography Scene */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-[#061A14] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={PROCESS_DOMAIN_SCENE_IMAGE}
                  alt="Pesquisa no Google aberta exibindo site com domínio próprio em destaque e conexão segura"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Clean bottom overlay caption tracking the active step */}
              <div className="bg-gradient-to-t from-[#051712] via-[#051712]/88 to-transparent px-6 pb-6 pt-10 -mt-14 relative z-10 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#1AA383]">
                    {currentStep?.index} · {currentStep?.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-white/82 line-clamp-2">
                    {currentStep?.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 pb-1">
                  {copy.steps.map((s, idx) => (
                    <button
                      key={s.index}
                      type="button"
                      aria-label={`${s.index} ${s.title}`}
                      onClick={() => {
                        setPaused(true);
                        setActiveStep(idx);
                      }}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeStep
                          ? "w-5 bg-[#1AA383]"
                          : "w-2 bg-white/30 hover:bg-white/55"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
