import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import { AboutSection } from "@/components/site/AboutSection";
import { BlogSection } from "@/components/site/BlogSection";
import { ContactSection } from "@/components/site/ContactSection";
import { DomainInternationalSection } from "@/components/site/DomainInternationalSection";
import { FaqSection } from "@/components/site/FaqSection";
import { FinalCtaSection } from "@/components/site/FinalCtaSection";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { HeroSection } from "@/components/site/HeroSection";
import { HowItWorksSection } from "@/components/site/HowItWorksSection";
import { Navbar } from "@/components/site/Navbar";
import { PackagesSection } from "@/components/site/PackagesSection";
import { PersuasionSection } from "@/components/site/PersuasionSection";
import { ProjectsSection } from "@/components/site/ProjectsSection";
import { ProofStrip } from "@/components/site/ProofStrip";
import { ServicesSection } from "@/components/site/ServicesSection";
import { DEFAULT_LANGUAGE, TRANSLATIONS } from "@/i18n/translations";
import type { Language } from "@/utils/contactValidation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Monolith Design | Sites Profissionais para Pequenos Negócios" },
      {
        name: "description",
        content:
          "Criamos sites profissionais com domínio próprio para pequenos negócios no Brasil, Portugal, EUA, Canadá e exterior. Projetos sob orçamento a partir de $ 250.",
      },
      {
        property: "og:title",
        content: "Monolith Design | Sites Profissionais para Pequenos Negócios",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/assets/brand/monolith-og.png" },
      {
        property: "og:description",
        content:
          "Sites sob medida com domínio incluído e orçamento rápido pelo WhatsApp ou em etapas.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/assets/brand/monolith-og.png" },
    ],
  }),
  component: Index,
});

function Index() {
  const [lang, setLang] = useState<Language>(DEFAULT_LANGUAGE);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "pt" || paramLang === "pt-pt" || paramLang === "en") {
      setLang(paramLang);
    }

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt-pt" ? "pt-PT" : lang === "pt" ? "pt-BR" : "en";
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  const [selectedWebsiteType, setSelectedWebsiteType] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const scrollToSection = (sectionId: string, focusContact = false) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      if (focusContact) {
        window.setTimeout(() => {
          fullNameInputRef.current?.focus({ preventScroll: true });
        }, 450);
      }
    }
  };

  const handleRequestSimilarProject = (websiteType: string) => {
    setSelectedWebsiteType(websiteType);
    scrollToSection("contact", true);
  };

  const handleRequestCustomQuote = () => {
    setSelectedBudget("Custom scope");
    if (!selectedWebsiteType) {
      setSelectedWebsiteType("Institutional website");
    }
    scrollToSection("contact", true);
  };

  const faqFooterLabel = lang === "en" ? "FAQ" : lang === "pt-pt" ? "Perguntas" : "Dúvidas";
  const capabilitiesFooterLabel =
    lang === "en" ? "Capabilities" : lang === "pt-pt" ? "Recursos" : "Recursos do site";

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#071F18] text-white antialiased selection:bg-[#1AA383] selection:text-[#051712]">
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#1AA383] origin-left z-50 pointer-events-none"
        />

        <Navbar lang={lang} onChangeLanguage={setLang} copy={t.nav} />

        <main className="flex-1">
          <HeroSection
            copy={t.hero}
            onStartProject={() => scrollToSection("contact", true)}
            onViewProjects={() => scrollToSection("projects")}
          />

          <ProofStrip items={t.proofStrip} />

          <ProjectsSection
            lang={lang}
            copy={t.projects}
            onOrderViaEmail={handleRequestSimilarProject}
          />

          <ServicesSection lang={lang} copy={t.services} />

          <PersuasionSection
            copy={t.persuasion}
            onStartProject={() => scrollToSection("contact", true)}
          />

          <HowItWorksSection copy={t.process} />

          <PackagesSection
            lang={lang}
            copy={t.capabilities}
            onRequestCustomQuote={handleRequestCustomQuote}
          />

          <DomainInternationalSection copy={t.domain} />

          <AboutSection copy={t.about} onStartProject={() => scrollToSection("contact", true)} />

          <BlogSection lang={lang} />

          <FaqSection copy={t.faq} />

          <FinalCtaSection
            copy={t.finalCta}
            onGoToEmailForm={() => scrollToSection("contact", true)}
          />

          <ContactSection
            lang={lang}
            copy={t.contact}
            preselectedWebsiteType={selectedWebsiteType}
            preselectedBudget={selectedBudget}
            fullNameInputRef={fullNameInputRef}
          />
        </main>

        <Footer
          copy={t.footer}
          nav={t.nav}
          capabilitiesLabel={capabilitiesFooterLabel}
          faqLabel={faqFooterLabel}
        />

        <FloatingWhatsApp copy={t.floatingWhatsApp} />
      </div>
    </MotionConfig>
  );
}
