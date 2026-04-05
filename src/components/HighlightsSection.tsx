"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const highlights = [
  {
    icon: "🍊",
    title: "Real Orange Juice",
    desc: "Made with 100% real orange juice extract for authentic, natural citrus flavor in every drop.",
    stat: "100%",
    statLabel: "Real Juice",
  },
  {
    icon: "✨",
    title: "Refreshing Fizz",
    desc: "Perfectly calibrated carbonation that delivers a crisp, tingling sensation with every sip.",
    stat: "4.2",
    statLabel: "CO₂ Volumes",
  },
  {
    icon: "🧊",
    title: "Ice Cold Perfection",
    desc: "Best served chilled at 4°C — the ideal temperature to unlock the full spectrum of flavor.",
    stat: "4°C",
    statLabel: "Optimal Temp",
  },
  {
    icon: "🌿",
    title: "Natural Ingredients",
    desc: "No artificial flavors — only carefully selected natural ingredients for a clean, vibrant taste.",
    stat: "0",
    statLabel: "Artificial Flavors",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function HighlightsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 md:py-40 bg-[#050505]">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-orange-400/80 mb-4 block">
            Why Fanta?
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white/90 leading-[1.1]">
            Pure Orange{" "}
            <span className="text-gradient-orange">Energy</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/40 max-w-lg mx-auto leading-relaxed">
            Every sip is a burst of sunshine, crafted from the finest ingredients nature has to offer.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl glass p-8 hover:border-orange-500/20 transition-colors duration-500 cursor-pointer"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-orange-500/[0.08] flex items-center justify-center text-2xl mb-6">
                  {item.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white/90 mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed mb-6">
                  {item.desc}
                </p>

                {/* Stat */}
                <div className="pt-5 border-t border-white/[0.04] flex items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold text-gradient-orange">
                    {item.stat}
                  </span>
                  <span className="text-[11px] text-white/30 tracking-wider uppercase">
                    {item.statLabel}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
