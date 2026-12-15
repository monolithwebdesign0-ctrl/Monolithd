import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface FluidWaveLayerProps {
  idPrefix: string;
  className?: string;
  opacity?: number;
}

export function FluidWaveLayer({ idPrefix, className = "", opacity = 0.55 }: FluidWaveLayerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 320"
      preserveAspectRatio="none"
      style={{ opacity }}
      className={`pointer-events-none w-full select-none ${className}`}
    >
      <defs>
        <linearGradient id={`${idPrefix}-w1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1AA383" stopOpacity="0.48" />
          <stop offset="50%" stopColor="#A3AE8E" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F4A3A" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-w2`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2AD1A8" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#14906F" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#071F18" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        fill={`url(#${idPrefix}-w1)`}
        d="M0,180 C220,90 420,250 660,155 C880,75 1060,210 1200,140 L1200,320 L0,320 Z"
        {...(reduceMotion
          ? {}
          : {
              animate: {
                d: [
                  "M0,180 C220,90 420,250 660,155 C880,75 1060,210 1200,140 L1200,320 L0,320 Z",
                  "M0,150 C240,240 460,85 700,178 C910,240 1070,95 1200,168 L1200,320 L0,320 Z",
                  "M0,180 C220,90 420,250 660,155 C880,75 1060,210 1200,140 L1200,320 L0,320 Z",
                ],
              },
            })}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.path
        fill={`url(#${idPrefix}-w2)`}
        d="M0,210 C260,280 480,120 740,200 C950,255 1100,150 1200,195 L1200,320 L0,320 Z"
        {...(reduceMotion
          ? {}
          : {
              animate: {
                d: [
                  "M0,210 C260,280 480,120 740,200 C950,255 1100,150 1200,195 L1200,320 L0,320 Z",
                  "M0,185 C250,125 500,275 760,165 C960,105 1090,235 1200,172 L1200,320 L0,320 Z",
                  "M0,210 C260,280 480,120 740,200 C950,255 1100,150 1200,195 L1200,320 L0,320 Z",
                ],
              },
            })}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.path
        fill="none"
        stroke="#A3AE8E"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        d="M-20,164 C240,80 450,236 690,140 C900,60 1070,194 1220,128"
        {...(reduceMotion
          ? {}
          : {
              animate: {
                d: [
                  "M-20,164 C240,80 450,236 690,140 C900,60 1070,194 1220,128",
                  "M-20,136 C250,224 470,74 710,166 C920,222 1080,82 1220,152",
                  "M-20,164 C240,80 450,236 690,140 C900,60 1070,194 1220,128",
                ],
              },
            })}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}
