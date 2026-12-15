import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";
import { BlogSection } from "@/components/site/BlogSection";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { BRAND_LOGO_HORIZONTAL } from "@/data/studioContent";
import { DEFAULT_LANGUAGE, TRANSLATIONS } from "@/i18n/translations";
import type { Language } from "@/utils/contactValidation";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog Monolith Design | Sites para pequenos negócios" },
      {
        name: "description",
        content:
          "Web design, portfólios e presença no Google para pequenos negócios no Brasil e em Portugal. Leia o blog da Monolith Design.",
      },
      {
        property: "og:title",
        content: "Blog Monolith Design | Sites para pequenos negócios",
      },
      {
        property: "og:description",
        content:
          "O seu próximo cliente pesquisa no Google antes de mandar mensagem. Dicas práticas para pequenos negócios.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/assets/brand/monolith-og.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/assets/brand/monolith-og.png" },
    ],
  }),
  component: BlogPage,
});

const LANG_OPTIONS: { code: Language; label: string; aria: string }[] = [
  { code: "pt", label: "BR", aria: "Português (Brasil)" },
  { code: "pt-pt", label: "PT", aria: "Português (Portugal)" },
  { code: "en", label: "EN", aria: "English" },
];

function BlogPage() {
  const [lang, setLang] = useState<Language>(DEFAULT_LANGUAGE);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "pt-pt" ? "pt-PT" : lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const backLabel = lang === "en" ? "Back to website" : "Voltar ao site";
  const faqLabel = lang === "en" ? "FAQ" : lang === "pt-pt" ? "Perguntas" : "Dúvidas";
  const capabilitiesLabel =
    lang === "en" ? "Capabilities" : lang === "pt-pt" ? "Recursos" : "Recursos do site";

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F1] text-[#071F18] antialiased selection:bg-[#1AA383] selection:text-[#051712]">
      <header className="sticky top-0 z-40 bg-[#071F18]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link
            to="/"
            aria-label={t.nav.logoAlt}
            className="inline-flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA383]"
          >
            <img
              src={BRAND_LOGO_HORIZONTAL}
              alt={t.nav.logoAlt}
              width={148}
              height={34}
              className="h-7 sm:h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>

            <div
              role="group"
              aria-label={lang === "en" ? "Select language" : "Selecionar idioma"}
              className="hidden sm:inline-flex items-center gap-1 shrink-0"
            >
              {LANG_OPTIONS.map((opt, idx) => {
                const active = lang === opt.code;
                return (
                  <span key={opt.code} className="inline-flex items-center gap-1">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/25 text-xs select-none">
                        /
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setLang(opt.code)}
                      aria-pressed={active}
                      aria-label={opt.aria}
                      className={`relative min-h-[34px] px-2 py-1 text-xs font-semibold tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                        active ? "text-[#1AA383]" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {opt.label}
                      {active && (
                        <span className="absolute left-1.5 right-1.5 bottom-0.5 h-[2px] rounded-full bg-[#1AA383]" />
                      )}
                    </button>
                  </span>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden bg-[#071F18]/98 border-t border-white/10 px-5 py-4 space-y-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-white"
            >
              <ArrowLeft className="w-4 h-4 text-[#1AA383]" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>

            <div className="pt-3 border-t border-white/12 flex items-center justify-between gap-4">
              <span className="text-xs text-white/60">{lang === "en" ? "Language" : "Idioma"}</span>
              <div className="inline-flex items-center gap-2">
                {LANG_OPTIONS.map((opt) => {
                  const active = lang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLang(opt.code);
                        setMobileMenuOpen(false);
                      }}
                      aria-pressed={active}
                      className={`min-h-[40px] min-w-[44px] px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1AA383] text-[#051712]"
                          : "bg-white/8 text-white/75 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <BlogSection lang={lang} full />
      </main>

      <Footer
        copy={t.footer}
        nav={t.nav}
        capabilitiesLabel={capabilitiesLabel}
        faqLabel={faqLabel}
        basePath="/"
      />

      <FloatingWhatsApp copy={t.floatingWhatsApp} />
    </div>
  );
}
