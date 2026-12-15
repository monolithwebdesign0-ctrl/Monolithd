import React from "react";

interface ForestArcBackdropProps {
  variant?: "hero" | "cta";
}

export function ForestArcBackdrop({ variant = "hero" }: ForestArcBackdropProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base deep forest gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "hero"
              ? "linear-gradient(135deg, #061A14 0%, #071F18 42%, #0B2B20 76%, #0E3D2E 100%)"
              : "linear-gradient(125deg, #071F18 0%, #0B2B20 48%, #0F4A3A 100%)",
        }}
      />

      {/* Sweeping sage & emerald light arc inspired by brand artwork */}
      <div className="animate-arc-drift absolute -inset-[10%]">
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-85"
        >
          <defs>
            <radialGradient id={`arcEmerald-${variant}`} cx="78%" cy="32%" r="62%">
              <stop offset="0%" stopColor="#14906F" stopOpacity="0.48" />
              <stop offset="48%" stopColor="#0F4A3A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#071F18" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`arcSage-${variant}`} cx="64%" cy="68%" r="48%">
              <stop offset="0%" stopColor="#A3AE8E" stopOpacity="0.34" />
              <stop offset="45%" stopColor="#14906F" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#071F18" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`rimLine-${variant}`} x1="15%" y1="95%" x2="95%" y2="45%">
              <stop offset="0%" stopColor="#A3AE8E" stopOpacity="0" />
              <stop offset="45%" stopColor="#A3AE8E" stopOpacity="0.32" />
              <stop offset="78%" stopColor="#1AA383" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#071F18" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill={`url(#arcEmerald-${variant})`} />
          <rect width="1440" height="900" fill={`url(#arcSage-${variant})`} />

          {/* Sweeping architectural shadow crescent along bottom */}
          <path
            d="M-60 880 C 380 650, 920 560, 1520 670 L 1520 940 L -60 940 Z"
            fill="#061913"
            fillOpacity="0.88"
          />
          <path
            d="M-60 878 C 380 648, 920 558, 1520 668"
            stroke={`url(#rimLine-${variant})`}
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>

      {/* Measured contrast scrim on left/text side so AA/AAA legibility is guaranteed */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,31,24,0.82) 0%, rgba(7,31,24,0.56) 52%, rgba(7,31,24,0.28) 100%)",
        }}
      />
    </div>
  );
}
