import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, ExternalLink, Maximize2, X } from "lucide-react";
import {
  HERO_SHOWCASE_PRINTS,
  SELECTED_PROJECTS,
  type ProjectScreenshot,
  type RealProject,
} from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import type { Language } from "@/utils/contactValidation";
import { ParticleField } from "./ParticleField";

interface ProjectsSectionProps {
  lang: Language;
  copy: LocalizedContent["projects"];
  onOrderViaEmail: (websiteType: string) => void;
}

function ProjectEditorialBlock({
  project,
  index,
  totalCount,
  lang,
  copy,
  onOrderViaEmail,
  onOpenLightbox,
}: {
  project: RealProject;
  index: number;
  totalCount: number;
  lang: Language;
  copy: LocalizedContent["projects"];
  onOrderViaEmail: (websiteType: string) => void;
  onOpenLightbox: (project: RealProject, screenshot: ProjectScreenshot) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [activeTagIndex, setActiveTagIndex] = useState(0);
  const localizedProject = copy.items[project.id];

  const localizedShots: ProjectScreenshot[] = project.screenshots.map((shot, idx) => ({
    src: shot.src,
    label: localizedProject?.screenshots[idx]?.label || shot.label,
    alt: localizedProject?.screenshots[idx]?.alt || shot.alt,
  }));

  const activeShot = localizedShots[activeShotIndex] || localizedShots[0]!;
  const mobileSrc =
    HERO_SHOWCASE_PRINTS[project.id]?.mobile || localizedShots[2]?.src || activeShot.src;
  const category = localizedProject?.category || project.category;
  const summary = localizedProject?.summary || project.summary;
  const highlights = localizedProject?.highlights || project.highlights;
  const dynamicTags = localizedProject?.dynamicTags || project.dynamicTags;
  const cleanHost = project.liveUrl.replace(/^https?:\/\//, "");
  const viewVerb = lang === "en" ? "View" : "Ver";
  const reverseDesktop = index % 2 === 1;

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setActiveTagIndex((prev) => (prev + 1) % dynamicTags.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [dynamicTags.length, reduceMotion]);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative py-10 sm:py-16 border-t border-white/12 first:border-t-0"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Showcase Side */}
        <div className={`lg:col-span-7 ${reverseDesktop ? "lg:order-2" : ""}`}>
          <div className="relative pb-6 pr-0 sm:pr-8">
            <button
              type="button"
              onClick={() => onOpenLightbox(project, activeShot)}
              aria-label={`${copy.clickToEnlarge}: ${project.title} · ${activeShot.label}`}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-[0_32px_70px_-18px_rgba(26,163,131,0.16)] text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA383]"
            >
              <div className="relative aspect-[16/9.6] w-full overflow-hidden bg-[#0A0A0A]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShot.src}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    initial={reduceMotion ? false : { opacity: 0.5, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0.4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.32 }}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                <span className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/80 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3 text-[#1AA383]" aria-hidden="true" />
                  <span>{copy.clickToEnlarge}</span>
                </span>
              </div>
            </button>

            <div className="hidden sm:block absolute right-0 bottom-0 w-[124px] overflow-hidden rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.9)] ring-1 ring-white/20 bg-black pointer-events-none">
              <div className="aspect-[9/16.2] w-full overflow-hidden">
                <img
                  src={mobileSrc}
                  alt={`${project.title} mobile`}
                  loading="lazy"
                  className="h-full w-full object-fill"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {localizedShots.map((shot, idx) => {
              const isActive = idx === activeShotIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveShotIndex(idx)}
                  aria-label={`${viewVerb} ${project.title} ${shot.label}`}
                  aria-pressed={isActive}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1AA383] text-[#051712] font-semibold shadow-sm"
                      : "bg-white/7 text-white/75 hover:text-white hover:bg-white/14"
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
            <span className="ml-auto text-xs text-white/50 font-medium hidden sm:inline">
              {cleanHost}
            </span>
          </div>
        </div>

        {/* Open Editorial Info Side */}
        <div
          className={`lg:col-span-5 flex flex-col justify-between ${
            reverseDesktop ? "lg:order-1" : ""
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
              <span className="font-semibold text-[#1AA383] tabular-nums">
                {String(index + 1).padStart(2, "0")} / {String(totalCount).padStart(2, "0")}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A3AE8E]">{copy.clientBadge}</span>
              <span aria-hidden="true">·</span>
              <span>{category}</span>
            </div>

            <h3 className="mt-3 font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-[1.06]">
              {project.title}
            </h3>

            <p className="mt-4 text-[15px] sm:text-base text-white/80 leading-[1.72]">{summary}</p>

            {/* Feature Strip */}
            <div className="mt-6 pt-5 border-t border-white/12">
              <p className="text-xs font-medium tracking-[0.04em] text-[#A3AE8E] mb-3">
                {copy.includedLabel}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
                {dynamicTags.map((tag, tagIdx) => {
                  const isFocused = tagIdx === activeTagIndex;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setActiveTagIndex(tagIdx);
                        if (tagIdx < localizedShots.length) {
                          setActiveShotIndex(tagIdx);
                        }
                      }}
                      className={`text-left transition-colors cursor-pointer py-0.5 border-b ${
                        isFocused
                          ? "text-[#1AA383] font-semibold border-[#1AA383]"
                          : "text-white/70 hover:text-white border-transparent"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-white/88 leading-relaxed"
                >
                  <Check className="w-4 h-4 mt-1 shrink-0 text-[#1AA383]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOrderViaEmail(project.websiteType)}
              className="btn-obsidian-glow inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383]"
            >
              <span>{copy.wantSimilar}</span>
              <ArrowUpRight className="w-4 h-4 text-[#1AA383]" aria-hidden="true" />
            </button>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full text-white/85 hover:text-[#1AA383] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>{copy.visitLive}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ lang, copy, onOrderViaEmail }: ProjectsSectionProps) {
  const reduceMotion = useReducedMotion();
  const [lightbox, setLightbox] = useState<{
    project: RealProject;
    screenshot: ProjectScreenshot;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
      }
    };
    if (lightbox) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  const lightboxLocalized = lightbox ? copy.items[lightbox.project.id] : null;
  const lightboxShots: ProjectScreenshot[] = lightbox
    ? lightbox.project.screenshots.map((shot, idx) => ({
        src: shot.src,
        label: lightboxLocalized?.screenshots[idx]?.label || shot.label,
        alt: lightboxLocalized?.screenshots[idx]?.alt || shot.alt,
      }))
    : [];

  return (
    <section
      id="projects"
      className="scroll-mt-20 relative overflow-hidden bg-black text-white py-16 md:py-26"
    >
      {/* Rich rising particles over pure black canvas */}
      <ParticleField density={30} className="opacity-95" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#A3AE8E] mb-2.5">
              {copy.eyebrow}
            </p>
            <h2 className="font-display font-bold text-white text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.05] tracking-tight text-balance">
              <span className="text-gradient-emerald">{copy.heading}</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="mt-6">
          {SELECTED_PROJECTS.map((project, index) => (
            <ProjectEditorialBlock
              key={project.id}
              project={project}
              index={index}
              totalCount={SELECTED_PROJECTS.length}
              lang={lang}
              copy={copy}
              onOrderViaEmail={onOrderViaEmail}
              onOpenLightbox={(proj, shot) => setLightbox({ project: proj, screenshot: shot })}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl bg-[#071F18] border border-white/15 shadow-2xl overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#A3AE8E]">
                  {lightbox.project.title} · {lightbox.screenshot.label}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display font-bold text-xl sm:text-2xl text-white"
                >
                  {lightboxLocalized?.category || lightbox.project.category}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={lightbox.project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#1AA383] hover:bg-[#23b895] text-[#051712] text-xs font-semibold transition-colors"
                >
                  <span>{copy.visitLiveShort}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label={copy.closePreview}
                  className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-black max-h-[72vh] overflow-auto">
              <img
                src={lightbox.screenshot.src}
                alt={lightbox.screenshot.alt}
                className="w-full h-auto object-contain mx-auto rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="px-6 py-4 bg-[#071F18] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {lightboxShots.map((shot) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setLightbox({ project: lightbox.project, screenshot: shot })}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      shot.src === lightbox.screenshot.src
                        ? "bg-[#1AA383] text-[#051712] font-semibold"
                        : "bg-white/8 text-white/75 hover:text-white"
                    }`}
                  >
                    {shot.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const type = lightbox.project.websiteType;
                  setLightbox(null);
                  onOrderViaEmail(type);
                }}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white text-[#071F18] hover:bg-[#1AA383] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{copy.orderSimilar}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
