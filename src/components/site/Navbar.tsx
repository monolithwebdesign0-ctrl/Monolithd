import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { BRAND_LOGO_HORIZONTAL } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";
import type { Language } from "@/utils/contactValidation";

interface NavbarProps {
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  copy: LocalizedContent["nav"];
}

const LANG_OPTIONS: { code: Language; label: string; aria: string }[] = [
  { code: "pt", label: "BR", aria: "Português (Brasil)" },
  { code: "pt-pt", label: "PT", aria: "Português (Portugal)" },
  { code: "en", label: "EN", aria: "English" },
];

export function Navbar({ lang, onChangeLanguage, copy }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY < 72) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6 && !mobileMenuOpen) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: copy.home, href: "#home" },
    { label: copy.projects, href: "#projects" },
    { label: copy.services, href: "#services" },
    { label: copy.about, href: "#about" },
    { label: copy.blog, href: "#blog" },
    { label: copy.contact, href: "#contact" },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const languageTitle = lang === "en" ? "Language" : "Idioma";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-[#071F18]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.28)]"
          : "bg-[#071F18]/35 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 md:h-[76px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Horizontal White Brand Logo */}
        <a
          href="#home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA383] rounded-md"
        >
          <img
            src={BRAND_LOGO_HORIZONTAL}
            alt={copy.logoAlt}
            width={158}
            height={36}
            className="h-7 sm:h-8 md:h-9 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation (Desktop) */}
        <nav
          aria-label={copy.ariaPrimary}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 after:absolute after:left-0 after:right-0 after:bottom-1 after:h-[1.5px] after:bg-[#1AA383] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA383] rounded-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Desktop Language Switcher + Mobile Hamburger Menu Only */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === "en" ? "Select language" : "Selecionar idioma"}
            className="hidden lg:inline-flex items-center gap-1 shrink-0"
          >
            {LANG_OPTIONS.map((opt, idx) => {
              const active = lang === opt.code;
              return (
                <React.Fragment key={opt.code}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25 text-xs select-none">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onChangeLanguage(opt.code)}
                    aria-pressed={active}
                    aria-label={opt.aria}
                    className={`relative min-h-[36px] px-2 py-1 text-xs font-semibold tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383] ${
                      active ? "text-[#1AA383]" : "text-white/65 hover:text-white"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nav-lang-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute left-1.5 right-1.5 bottom-0.5 h-[2px] rounded-full bg-[#1AA383]"
                      />
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? copy.closeMenu : copy.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer: Navigation + Spacious Language Selector */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={copy.ariaMobile}
          className="lg:hidden bg-[#071F18]/98 backdrop-blur-lg border-t border-white/10 px-5 py-5 flex flex-col gap-1 text-white shadow-2xl"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="min-h-[44px] flex items-center px-3 rounded-xl text-base font-medium text-white/88 hover:text-white hover:bg-white/8 transition-colors"
            >
              {link.label}
            </a>
          ))}

          <div className="mt-4 pt-4 border-t border-white/12 flex items-center justify-between gap-4 px-3">
            <span className="text-xs font-medium text-white/60">{languageTitle}</span>
            <div
              role="group"
              aria-label={lang === "en" ? "Select language" : "Selecionar idioma"}
              className="inline-flex items-center gap-2"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(opt.code);
                      setMobileMenuOpen(false);
                    }}
                    aria-pressed={active}
                    aria-label={opt.aria}
                    className={`min-h-[40px] min-w-[44px] px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1AA383] text-[#051712]"
                        : "bg-white/8 text-white/75 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
