import React from "react";
import { STUDIO_CONTACT, WHATSAPP_ICON_IMAGE } from "@/data/studioContent";
import type { LocalizedContent } from "@/i18n/translations";

interface FloatingWhatsAppProps {
  copy: LocalizedContent["floatingWhatsApp"];
}

export function FloatingWhatsApp({ copy }: FloatingWhatsAppProps) {
  const href = `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(copy.prefill)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-2.5 min-h-[50px] min-w-[50px] px-3 sm:px-5 py-2.5 rounded-full bg-[#071F18]/95 hover:bg-[#0B2B20] text-white text-xs sm:text-sm font-semibold shadow-[0_14px_34px_rgba(0,0,0,0.45)] border border-[#1AA383]/50 backdrop-blur-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA383]"
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white p-1 shrink-0 shadow-xs">
        <img
          src={WHATSAPP_ICON_IMAGE}
          alt=""
          width={20}
          height={20}
          className="w-full h-full object-contain"
        />
      </span>
      <span className="hidden sm:inline">{copy.tooltip}</span>
    </a>
  );
}
