"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 px-6 md:px-10 bg-black/70 backdrop-blur-xl border-b border-white/[0.04]"
          : "py-5 px-6 md:px-10"
      }`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="text-xl drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]">
            🍊
          </span>
          <span className="text-sm font-extrabold tracking-[0.25em] text-gradient-orange">
            FANTA
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#discover">Discover</NavLink>
          <NavLink href="#story">Story</NavLink>
          <a
            href="#grab"
            className="px-5 py-2 text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-full shadow-[0_3px_12px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_24px_rgba(249,115,22,0.5)] hover:scale-105 transition-all duration-300"
          >
            Get Yours
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-[13px] font-medium text-white/50 hover:text-orange-400 transition-colors duration-300 relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-orange-500 group-hover:w-full transition-all duration-300" />
    </a>
  );
}
