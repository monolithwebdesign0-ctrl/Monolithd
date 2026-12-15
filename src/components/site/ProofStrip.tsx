import React from "react";

interface ProofStripProps {
  items: string[];
}

export function ProofStrip({ items }: ProofStripProps) {
  const repeated = [...items, ...items];

  return (
    <section
      aria-label="Diferenciais"
      className="group relative overflow-hidden bg-[#051712] border-y border-white/12 text-white py-5"
    >
      {/* Subtle 3D perspective stage */}
      <div style={{ perspective: "900px" }} className="w-full overflow-hidden">
        <div
          style={{
            transform: "rotateX(8deg)",
            transformStyle: "preserve-3d",
          }}
          className="flex w-max items-center animate-marquee-track"
        >
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-6 px-6 shrink-0">
              <span
                aria-hidden="true"
                className="h-2 w-2 rotate-45 bg-[#1AA383] shadow-[0_0_10px_rgba(26,163,131,0.85)]"
              />
              <span className="font-display font-semibold text-base sm:text-lg tracking-wide text-white/90 whitespace-nowrap">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#051712] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#051712] to-transparent"
      />
    </section>
  );
}
