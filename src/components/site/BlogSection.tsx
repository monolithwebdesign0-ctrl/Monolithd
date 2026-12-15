import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { BLOG_POSTS, STUDIO_CONTACT, WHATSAPP_ICON_IMAGE } from "@/data/studioContent";
import type { Language } from "@/utils/contactValidation";

const BLOG_LABELS: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    more: string;
    less: string;
    whatsapp: string;
    email: string;
    whatsappPrefill: string;
  }
> = {
  pt: {
    eyebrow: "Conteúdo prático",
    title: "Blog",
    subtitle: "Ideias diretas para o seu negócio ser encontrado e vender mais.",
    all: "Ver página do blog",
    more: "Ler post completo",
    less: "Recolher post",
    whatsapp: "Pedir uma prévia",
    email: "Enviar e-mail",
    whatsappPrefill:
      "Olá! Li o post no blog sobre sites para pequenos negócios e gostaria de ver uma prévia sem compromisso para o meu negócio.",
  },
  "pt-pt": {
    eyebrow: "Conteúdo prático",
    title: "Blog",
    subtitle: "Ideias diretas para o teu negócio ser encontrado e gerar mais pedidos.",
    all: "Ver página do blog",
    more: "Ler artigo completo",
    less: "Recolher artigo",
    whatsapp: "Pedir uma prévia",
    email: "Enviar e-mail",
    whatsappPrefill:
      "Olá! Li o artigo no blog sobre criação de sites e gostaria de ver uma prévia sem compromisso para o meu negócio.",
  },
  en: {
    eyebrow: "Insights",
    title: "Blog",
    subtitle: "Practical ideas to help small businesses get found and win more quotes.",
    all: "Open blog page",
    more: "Read full post",
    less: "Collapse post",
    whatsapp: "Request a preview",
    email: "Send email",
    whatsappPrefill:
      "Hello! I read your blog post about small business websites and would like a no-commitment preview for my business.",
  },
};

function BlogPostCard({
  post,
  lang,
  full,
}: {
  post: (typeof BLOG_POSTS)[number];
  lang: Language;
  full: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(full);
  const copy = post[lang];
  const t = BLOG_LABELS[lang];
  const TitleTag = full ? "h2" : "h3";

  return (
    <article className="border-t border-[#071F18]/15 py-8 sm:py-10">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#0F6E54] mb-2.5">
          {copy.category}
        </p>

        <TitleTag className="font-display font-bold text-[#071F18] text-[clamp(1.55rem,2.8vw,2.2rem)] leading-[1.16] tracking-[-0.02em] text-balance">
          {copy.title}
        </TitleTag>

        <p
          className={`mt-4 text-sm sm:text-base leading-[1.75] text-[#071F18]/80 ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {copy.body}
        </p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
              className="overflow-hidden"
            >
              <div className="mt-6 pt-6 border-t border-[#071F18]/10 space-y-5">
                {copy.slides.map((section) => (
                  <div key={section.slideNumber} className="space-y-1.5">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#0F6E54]">
                      {section.tag}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#071F18]">
                      {section.headline}
                      {section.accentWord}: {section.summary}
                    </p>
                  </div>
                ))}

                <div className="pt-4 border-t border-[#071F18]/10">
                  <p className="font-semibold text-base sm:text-lg text-[#071F18]">
                    {copy.callToAction}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                        t.whatsappPrefill,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-obsidian-glow inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap"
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
                      <span>{t.whatsapp}</span>
                    </a>

                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl border border-[#071F18]/20 bg-white hover:bg-[#EAEDE6] text-[#071F18] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{t.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!full && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-5 inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0F6E54] hover:text-[#071F18] transition-colors cursor-pointer"
          >
            <span>{expanded ? t.less : t.more}</span>
            {expanded ? (
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </article>
  );
}

export function BlogSection({ lang, full = false }: { lang: Language; full?: boolean }) {
  const t = BLOG_LABELS[lang];
  const Heading = full ? "h1" : "h2";

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="scroll-mt-20 bg-[#F4F5F1] text-[#071F18] py-16 md:py-24 paper-grain"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0F6E54] mb-2.5">
              {t.eyebrow}
            </p>
            <Heading
              id="blog-heading"
              className="font-display font-bold text-gradient-emerald-light-bg text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] tracking-[-0.025em]"
            >
              {t.title}
            </Heading>
            <p className="mt-3 text-sm sm:text-base text-[#071F18]/75">{t.subtitle}</p>
          </div>

          {!full && (
            <Link
              to="/blog"
              className="self-start sm:self-end inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl border border-[#071F18]/18 bg-white hover:border-[#14906F] text-sm font-semibold text-[#071F18] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.all}</span>
              <ArrowRight className="w-4 h-4 text-[#0F6E54]" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="border-b border-[#071F18]/15">
          {BLOG_POSTS.map((post) => (
            <BlogPostCard key={post.id} post={post} lang={lang} full={full} />
          ))}
        </div>
      </div>
    </section>
  );
}
