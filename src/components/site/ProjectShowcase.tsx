import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, Search } from "lucide-react";
import {
  GOOGLE_WORDMARK_IMAGE,
  HERO_SHOWCASE_PRINTS,
  SELECTED_PROJECTS,
} from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface ProjectShowcaseProps {
  copy: LocalizedContent["hero"];
}

export function ProjectShowcase({ copy }: ProjectShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const project = SELECTED_PROJECTS[activeIndex] ?? SELECTED_PROJECTS[0]!;
  const prints = HERO_SHOWCASE_PRINTS[project.id] ?? {
    desktop: project.screenshots[0]?.src || "",
    mobile: project.screenshots[2]?.src || project.screenshots[0]?.src || "",
  };
  const cleanHost = project.liveUrl.replace(/^https?:\/\//, "");

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SELECTED_PROJECTS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 76, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full pt-1 sm:pt-2"
    >
      {/* Official Google Wordmark + Search Bar arriving from bottom to top */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 flex flex-col items-center -mb-5 sm:-mb-7 px-3"
      >
        <img
          src={GOOGLE_WORDMARK_IMAGE}
          alt="Google"
          width={140}
          height={42}
          className="h-7 sm:h-8 w-auto object-contain mb-2 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
          referrerPolicy="no-referrer"
        />

        <div className="w-full max-w-[340px] sm:max-w-[430px] flex items-center gap-3 rounded-full bg-white text-[#1f2937] border border-white/80 px-4 py-2 sm:py-2.5 shadow-[0_20px_44px_-10px_rgba(0,0,0,0.65)]">
          <Search className="w-4 h-4 text-[#5f6368] shrink-0" aria-hidden="true" />

          <div className="min-w-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-between gap-2"
              >
                <span className="truncate font-semibold text-sm sm:text-[15px] text-[#071F18]">
                  {project.title}
                </span>
                <span className="hidden xs:inline truncate text-[11px] font-medium text-[#14906F]">
                  {cleanHost}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={project.title}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1AA383] text-[#051712] hover:bg-[#23b895] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Enlarged Desktop & Mobile Showcase sliding infinitely side-by-side */}
      <div className="relative mx-auto w-full max-w-[700px] pb-5 sm:pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(26,163,131,0.26),transparent_68%)] blur-2xl"
        />

        {/* Large Desktop Display */}
        <div className="relative z-10 w-[96%] rounded-2xl bg-[#0D1411] p-1.5 sm:p-2 shadow-[0_32px_75px_-18px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
          <div className="relative aspect-[2.02/1] w-full overflow-hidden rounded-xl bg-[#051712]">
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={`${project.id}-pc`}
                src={prints.desktop}
                alt={`${project.title} desktop`}
                initial={reduceMotion ? false : { x: "100%", opacity: 0.92 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={reduceMotion ? { opacity: 1 } : { x: "-100%", opacity: 0.92 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-fill"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Sleek Companion Mobile Display */}
        <div className="absolute right-0 bottom-0 z-20 w-[22%] sm:w-[20%] rounded-[20px] sm:rounded-[24px] bg-[#0B120F] p-1 sm:p-1.5 shadow-[0_24px_55px_-10px_rgba(0,0,0,0.88)] ring-1 ring-white/25">
          <div className="relative aspect-[9/16.2] w-full overflow-hidden rounded-[15px] sm:rounded-[18px] bg-[#051712]">
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={`${project.id}-mobile`}
                src={prints.mobile}
                alt={`${project.title} mobile`}
                initial={reduceMotion ? false : { x: "100%", opacity: 0.92 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={reduceMotion ? { opacity: 1 } : { x: "-100%", opacity: 0.92 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-fill"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Minimal quiet label below without prev/play/next circle controls */}
      <p className="mt-1 text-center lg:text-left text-xs text-white/60 max-w-[700px] mx-auto px-1">
        {project.title} · {copy.showcaseTapHint}
      </p>
    </motion.div>
  );
}
