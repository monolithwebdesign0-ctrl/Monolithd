import React from "react";
import { BRAND_LOGO_VERTICAL, STUDIO_CONTACT } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface FooterProps {
  copy: LocalizedContent["footer"];
  nav: LocalizedContent["nav"];
  capabilitiesLabel: string;
  faqLabel: string;
  basePath?: string;
}

export function Footer({ copy, nav, capabilitiesLabel, faqLabel, basePath = "" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: nav.home, href: `${basePath}#home` },
    { label: nav.projects, href: `${basePath}#projects` },
    { label: nav.services, href: `${basePath}#services` },
    { label: capabilitiesLabel, href: `${basePath}#packages` },
    { label: nav.about, href: `${basePath}#about` },
    { label: nav.blog, href: `${basePath}#blog` },
    { label: faqLabel, href: `${basePath}#faq` },
    { label: nav.contact, href: `${basePath}#contact` },
  ];

  return (
    <footer className="relative overflow-hidden forest-grain bg-[#051712] text-white border-t border-white/10">
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Vertical White Logo + Brand Summary */}
          <div className="md:col-span-5">
            <a
              href={`${basePath}#home`}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA383] rounded-lg"
            >
              <img
                src={BRAND_LOGO_VERTICAL}
                alt={copy.logoAlt}
                width={150}
                height={120}
                loading="lazy"
                className="h-24 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>

            <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[#A3AE8E]">
              {copy.tagline}
            </p>

            <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed max-w-sm">
              {copy.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#A3AE8E] mb-4">
              {copy.navTitle}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-[#1AA383] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#A3AE8E] mb-4">
              {copy.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={STUDIO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-[#1AA383] transition-colors tabular-nums"
                >
                  WhatsApp · {STUDIO_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="text-white/80 hover:text-[#1AA383] transition-colors break-all"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-[#1AA383] transition-colors"
                >
                  Instagram · @{STUDIO_CONTACT.instagramHandle}
                </a>
              </li>
            </ul>

            <p className="mt-5 text-xs text-white/60 leading-relaxed max-w-xs">
              {copy.serviceArea}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {currentYear} {copy.rightsReserved}
          </p>
          <p className="tracking-[0.16em] uppercase text-[#A3AE8E]/80">{copy.discipline}</p>
        </div>
      </div>
    </footer>
  );
}
