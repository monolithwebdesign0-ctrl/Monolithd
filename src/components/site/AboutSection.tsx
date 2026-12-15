import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Code2, Compass, Target } from "lucide-react";
import { BRAND_LOGO_VERTICAL, STUDIO_EMERALD_WAVES_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface AboutSectionProps {
  copy: LocalizedContent["about"];
  onStartProject: () => void;
}

const PILLAR_ICONS = [Compass, Code2, Target] as const;

export function AboutSection({ copy, onStartProject }: AboutSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 relative overflow-hidden forest-grain bg-[#0B2B20] text-white py-16 md:py-24"
    >
      <img
        src={STUDIO_EMERALD_WAVES_IMAGE}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.16] mix-blend-screen"
        referrerPolicy="no-referrer"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(26,163,131,0.18),transparent_62%)]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative + 3 Pillars */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-[#A3AE8E] mb-2.5">
              {copy.eyebrow}
            </p>

            <h2 className="font-display font-bold text-gradient-emerald text-[clamp(1.95rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.025em] text-balance">
              {copy.heading}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-white/80 leading-[1.7] max-w-2xl">
              <p>{copy.p1}</p>
              <p>{copy.p2}</p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {copy.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] ?? Compass;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-[#071F18]/82 p-5"
                  >
                    <Icon className="w-5 h-5 text-[#1AA383] stroke-[1.6]" aria-hidden="true" />
                    <h3 className="mt-3 font-display font-semibold text-lg text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/74 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onStartProject}
                className="btn-obsidian-glow inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3 rounded-2xl text-sm font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{copy.cta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#2AD1A8]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Card: Official Vertical Logo + Radial Emerald Glow + Vector Liquid Waves */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden forest-grain rounded-3xl border border-[#1AA383]/25 bg-[#061A14] p-8 sm:p-10 text-center shadow-[0_28px_70px_-24px_rgba(0,0,0,0.6)]">
              {/* Intense Radial Emerald & Sage Glow behind the M Logo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(26,163,131,0.44)_0%,rgba(163,174,142,0.18)_34%,rgba(7,31,24,0.88)_74%)]"
              />

              {/* Vectorized Fluid Wave Layers flowing smoothly behind the logo */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 260"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-0 h-[72%] w-full opacity-55"
              >
                <defs>
                  <linearGradient id="monolith-wave-1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1AA383" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#A3AE8E" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0F4A3A" stopOpacity="0.05" />
                  </linearGradient>
                  <linearGradient id="monolith-wave-2" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#23B895" stopOpacity="0.35" />
                    <stop offset="60%" stopColor="#14906F" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#071F18" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <motion.path
                  fill="url(#monolith-wave-1)"
                  d="M0,120 C90,72 165,168 255,112 C325,68 375,132 420,98 L420,260 L0,260 Z"
                  {...(reduceMotion
                    ? {}
                    : {
                        animate: {
                          d: [
                            "M0,120 C90,72 165,168 255,112 C325,68 375,132 420,98 L420,260 L0,260 Z",
                            "M0,104 C85,154 175,68 265,126 C335,162 380,82 420,114 L420,260 L0,260 Z",
                            "M0,120 C90,72 165,168 255,112 C325,68 375,132 420,98 L420,260 L0,260 Z",
                          ],
                        },
                      })}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                />

                <motion.path
                  fill="url(#monolith-wave-2)"
                  d="M0,148 C100,192 185,96 280,142 C345,172 388,118 420,138 L420,260 L0,260 Z"
                  {...(reduceMotion
                    ? {}
                    : {
                        animate: {
                          d: [
                            "M0,148 C100,192 185,96 280,142 C345,172 388,118 420,138 L420,260 L0,260 Z",
                            "M0,132 C105,92 195,188 285,122 C350,84 388,158 420,124 L420,260 L0,260 Z",
                            "M0,148 C100,192 185,96 280,142 C345,172 388,118 420,138 L420,260 L0,260 Z",
                          ],
                        },
                      })}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />

                <motion.path
                  fill="none"
                  stroke="#A3AE8E"
                  strokeOpacity="0.32"
                  strokeWidth="1.2"
                  d="M-10,112 C95,62 180,158 275,98 C345,54 390,114 430,86"
                  {...(reduceMotion
                    ? {}
                    : {
                        animate: {
                          d: [
                            "M-10,112 C95,62 180,158 275,98 C345,54 390,114 430,86",
                            "M-10,94 C90,142 185,54 280,118 C345,152 390,72 430,104",
                            "M-10,112 C95,62 180,158 275,98 C345,54 390,114 430,86",
                          ],
                        },
                      })}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>

              {/* Soft center halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative mx-auto w-56 h-56 rounded-full bg-[#1AA383]/22 blur-3xl -mb-44"
              />

              <div className="relative z-10 mx-auto flex justify-center py-6">
                <img
                  src={BRAND_LOGO_VERTICAL}
                  alt={copy.logoAlt}
                  width={180}
                  height={144}
                  loading="lazy"
                  className="h-32 sm:h-36 w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative z-10 mt-6 pt-6 border-t border-white/12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A3AE8E]">
                  {copy.behindTitle}
                </p>
                <p className="mt-3 text-base text-white/85 leading-[1.65]">{copy.behindBody}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
