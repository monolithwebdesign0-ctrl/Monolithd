import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface Particle {
  id: number;
  left: string;
  topStart: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  color: string;
}

const PARTICLES: Particle[] = [
  {
    id: 1,
    left: "5%",
    topStart: "18%",
    size: 3.5,
    duration: 11,
    delay: -2,
    driftX: 16,
    color: "#1AA383",
  },
  {
    id: 2,
    left: "11%",
    topStart: "68%",
    size: 2.5,
    duration: 15,
    delay: -6,
    driftX: -12,
    color: "#A3AE8E",
  },
  {
    id: 3,
    left: "17%",
    topStart: "32%",
    size: 4,
    duration: 13,
    delay: -4,
    driftX: 20,
    color: "#2AD1A8",
  },
  {
    id: 4,
    left: "23%",
    topStart: "82%",
    size: 2.5,
    duration: 17,
    delay: -1,
    driftX: -18,
    color: "#A3AE8E",
  },
  {
    id: 5,
    left: "29%",
    topStart: "14%",
    size: 3,
    duration: 12,
    delay: -5,
    driftX: 14,
    color: "#1AA383",
  },
  {
    id: 6,
    left: "34%",
    topStart: "52%",
    size: 2.5,
    duration: 14,
    delay: -8,
    driftX: -14,
    color: "#E6E9DF",
  },
  {
    id: 7,
    left: "40%",
    topStart: "26%",
    size: 4,
    duration: 13,
    delay: -3,
    driftX: 22,
    color: "#2AD1A8",
  },
  {
    id: 8,
    left: "46%",
    topStart: "74%",
    size: 2.5,
    duration: 16,
    delay: -7,
    driftX: -10,
    color: "#A3AE8E",
  },
  {
    id: 9,
    left: "52%",
    topStart: "12%",
    size: 3.5,
    duration: 12,
    delay: -2.5,
    driftX: 18,
    color: "#1AA383",
  },
  {
    id: 10,
    left: "58%",
    topStart: "44%",
    size: 3,
    duration: 15,
    delay: -4.5,
    driftX: -20,
    color: "#A3AE8E",
  },
  {
    id: 11,
    left: "63%",
    topStart: "22%",
    size: 3,
    duration: 14,
    delay: -1.5,
    driftX: 12,
    color: "#2AD1A8",
  },
  {
    id: 12,
    left: "69%",
    topStart: "66%",
    size: 4,
    duration: 16,
    delay: -3.5,
    driftX: -16,
    color: "#1AA383",
  },
  {
    id: 13,
    left: "75%",
    topStart: "16%",
    size: 2.5,
    duration: 12,
    delay: -6.5,
    driftX: 18,
    color: "#E6E9DF",
  },
  {
    id: 14,
    left: "81%",
    topStart: "48%",
    size: 3.5,
    duration: 14,
    delay: -2.2,
    driftX: -16,
    color: "#2AD1A8",
  },
  {
    id: 15,
    left: "86%",
    topStart: "24%",
    size: 3,
    duration: 13,
    delay: -5.4,
    driftX: 15,
    color: "#A3AE8E",
  },
  {
    id: 16,
    left: "92%",
    topStart: "70%",
    size: 3.5,
    duration: 15,
    delay: -3.1,
    driftX: -14,
    color: "#1AA383",
  },
  {
    id: 17,
    left: "14%",
    topStart: "8%",
    size: 3,
    duration: 11,
    delay: -7.2,
    driftX: 14,
    color: "#2AD1A8",
  },
  {
    id: 18,
    left: "37%",
    topStart: "10%",
    size: 2.5,
    duration: 13,
    delay: -0.8,
    driftX: -12,
    color: "#E6E9DF",
  },
  {
    id: 19,
    left: "61%",
    topStart: "9%",
    size: 3.5,
    duration: 12,
    delay: -9.1,
    driftX: 16,
    color: "#1AA383",
  },
  {
    id: 20,
    left: "84%",
    topStart: "11%",
    size: 3,
    duration: 11,
    delay: -4.2,
    driftX: -15,
    color: "#A3AE8E",
  },
  {
    id: 21,
    left: "26%",
    topStart: "38%",
    size: 2.5,
    duration: 14,
    delay: -10.4,
    driftX: 12,
    color: "#1AA383",
  },
  {
    id: 22,
    left: "71%",
    topStart: "34%",
    size: 3.5,
    duration: 13,
    delay: -8.3,
    driftX: -18,
    color: "#2AD1A8",
  },
];

export function ParticleField({
  className = "",
  density,
}: {
  className?: string;
  density?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  const visibleParticles = density ? PARTICLES.slice(0, density) : PARTICLES;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden z-[3] ${className}`}
    >
      {visibleParticles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: 0, x: 0, opacity: 0.35 }}
          animate={{
            y: [0, -160, -340],
            x: [0, p.driftX, -p.driftX * 0.4],
            opacity: [0, 0.9, 0.75, 0],
            scale: [0.85, 1.15, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: p.left,
            top: p.topStart,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
          className="absolute rounded-full will-change-transform"
        />
      ))}
    </div>
  );
}
