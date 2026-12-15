import React, { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { STUDIO_EMERALD_WAVES_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import { ForestArcBackdrop } from "./ForestArcBackdrop";
import { FluidWaveLayer } from "./FluidWaveLayer";
import { ParticleField } from "./ParticleField";
import { ProjectShowcase } from "./ProjectShowcase";

interface HeroSectionProps {
  copy: LocalizedContent["hero"];
  onStartProject: () => void;
  onViewProjects: () => void;
}

function KineticActionButton({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...(reduceMotion
        ? {}
        : {
            style: { x, y },
            whileTap: { scale: 0.96, y: 1 },
          })}
      transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383] ${
        variant === "primary"
          ? "btn-obsidian-glow"
          : "bg-white/6 hover:bg-white/12 text-white border border-white/18 hover:border-[#1AA383]/60 transition-all duration-150 active:scale-[0.96]"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-[linear-gradient(110deg,transparent_20%,rgba(26,163,131,0.28)_50%,transparent_80%)]"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

export function HeroSection({ copy, onStartProject, onViewProjects }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden forest-grain bg-[#071F18] text-white">
      <ForestArcBackdrop variant="hero" />

      {/* Atmospheric 3D glass wave backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={STUDIO_EMERALD_WAVES_IMAGE}
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center opacity-35 mix-blend-lighten"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,31,24,0.92) 0%, rgba(7,31,24,0.68) 50%, rgba(7,31,24,0.48) 100%), linear-gradient(180deg, rgba(7,31,24,0.5) 0%, transparent 32%, #071F18 98%)",
          }}
        />
      </div>

      {/* Organic flowing liquid waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] z-[1] overflow-hidden"
      >
        <FluidWaveLayer idPrefix="hero-wave" className="h-full" opacity={0.38} />
      </div>

      <ParticleField density={24} />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 pt-24 sm:pt-28 md:pt-34 pb-12 sm:pb-16 md:pb-24">
        <div className="grid lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-10 lg:gap-8 items-center">
          {/* Left Focal Copy — rises cleanly from bottom to top */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#A3AE8E] mb-3.5">
              {copy.eyebrow}
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.15rem,4.7vw,3.95rem)] leading-[1.04] tracking-[-0.025em] text-balance">
              {copy.headlineSegments.map((seg, i) => (
                <span key={i} className={seg.highlight ? "text-gradient-emerald" : "text-white"}>
                  {seg.text}
                </span>
              ))}
            </h1>

            <p className="mt-5 text-[15px] sm:text-base md:text-[17px] text-white/80 leading-[1.7] max-w-lg">
              {copy.subtitle}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <KineticActionButton onClick={onStartProject} variant="primary">
                <span>{copy.primaryCta}</span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#1AA383] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </KineticActionButton>

              <KineticActionButton onClick={onViewProjects} variant="secondary">
                <span>{copy.secondaryCta}</span>
              </KineticActionButton>
            </div>
          </motion.div>

          {/* Right Large Showcase rising from bottom to top with infinite slide */}
          <ProjectShowcase copy={copy} />
        </div>
      </div>
    </section>
  );
}
