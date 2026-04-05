"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "1940", label: "Year Founded" },
  { value: "190+", label: "Countries" },
  { value: "#1", label: "Orange Soda" },
];

export default function HeritageSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 md:py-40 bg-[#050505] overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10" ref={ref}>
        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center mb-28">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-orange-400/80 mb-4 block">
              The Heritage
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white/90 leading-[1.1] mb-6">
              Aranciata{" "}
              <span className="text-gradient-orange">Legacy</span>
            </h2>
            <p className="text-base text-white/45 leading-relaxed max-w-md">
              Born in the sun-drenched groves of Italy, Fanta Aranciata
              captures the essence of Mediterranean oranges in a perfectly
              balanced recipe passed down through generations. Each can
              is a tribute to the art of authentic Italian refreshment.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="glass rounded-3xl p-10">
              <blockquote className="text-xl md:text-2xl font-medium text-white/70 leading-relaxed italic tracking-tight">
                &ldquo;Every drop carries the warmth of Italian sunshine
                and the craft of generations.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-sm font-bold">
                  FA
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/70">Fanta Aranciata</p>
                  <p className="text-xs text-white/30">Since 1940</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-0"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-10 sm:gap-0">
              <div className="text-center px-12">
                <span className="block text-5xl md:text-6xl font-black text-gradient-orange mb-2">
                  {stat.value}
                </span>
                <span className="text-[11px] text-white/30 tracking-[0.2em] uppercase">
                  {stat.label}
                </span>
              </div>
              {i < stats.length - 1 && (
                <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
