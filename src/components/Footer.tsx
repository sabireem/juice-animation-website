"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-[#030303] border-t border-white/[0.03]">
      {/* Top CTA strip */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/[0.03] via-transparent to-amber-500/[0.03]" />
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 text-center relative z-10">
          <motion.p
            className="text-sm text-white/30 tracking-wider mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Ready to Refresh?
          </motion.p>
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full text-white text-sm font-semibold tracking-wide shadow-[0_4px_20px_rgba(249,115,22,0.35)] hover:shadow-[0_8px_36px_rgba(249,115,22,0.5)] hover:scale-105 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span>Buy Now — $1.99</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.03]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="text-lg">🍊</span>
            <span className="text-xs font-extrabold tracking-[0.25em] text-gradient-orange">
              FANTA
            </span>
          </div>

          <p className="text-[11px] text-white/20 tracking-wider">
            © 2026 Fanta Aranciata — Taste The Sensation. All rights reserved.
          </p>

          <div className="flex gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[11px] text-white/20 hover:text-orange-400 transition-colors duration-300 tracking-wider"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
