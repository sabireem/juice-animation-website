"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";

// ─── Configuration ───
const TOTAL_FRAMES = 40;
const FRAME_PREFIX = "/frames/ezgif-frame-";
const FRAME_EXT = ".jpg";

function padNumber(n: number, width: number): string {
  return String(n).padStart(width, "0");
}

function getFramePath(index: number): string {
  return `${FRAME_PREFIX}${padNumber(index, 3)}${FRAME_EXT}`;
}

// ═══════════════════ SCROLL CANVAS COMPONENT ═══════════════════
export default function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastFrameRef = useRef<number>(-1);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Mark mounted
  useEffect(() => {
    setMounted(true);
  }, []);

  // ─── Preload images ───
  useEffect(() => {
    let loadedCount = 0;
    const imageArray: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i + 1);
      img.onload = img.onerror = () => {
        loadedCount++;
        setProgress(loadedCount / TOTAL_FRAMES);
        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = imageArray;
          setLoaded(true);
        }
      };
      imageArray[i] = img;
    }
  }, []);

  // ─── Scroll tracking via useScroll on the container ───
  // Only pass target when mounted to avoid hydration ref issues
  const { scrollYProgress } = useScroll(
    mounted && containerRef.current
      ? { target: containerRef, offset: ["start start", "end end"] }
      : undefined
  );

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.0001,
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // ─── Canvas draw helper ───
  const drawImageToCanvas = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW: number, drawH: number, drawX: number, drawY: number;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
      drawX = 0;
      drawY = (ch - drawH) / 2;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
      drawX = (cw - drawW) / 2;
      drawY = 0;
    }
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // ─── Resize canvas ───
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (imagesRef.current.length > 0 && lastFrameRef.current >= 0) {
      drawImageToCanvas(imagesRef.current[lastFrameRef.current]);
    }
  }, [drawImageToCanvas]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  // ─── Draw first frame when loaded ───
  useEffect(() => {
    if (loaded && imagesRef.current.length > 0) {
      resizeCanvas();
      drawImageToCanvas(imagesRef.current[0]);
      lastFrameRef.current = 0;
    }
  }, [loaded, resizeCanvas, drawImageToCanvas]);

  // ─── Scroll-driven frame rendering ───
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!loaded || imagesRef.current.length === 0) return;
    const idx = Math.max(0, Math.min(Math.round(latest), TOTAL_FRAMES - 1));
    if (idx === lastFrameRef.current) return;
    drawImageToCanvas(imagesRef.current[idx]);
    lastFrameRef.current = idx;
  });

  // ─── Text overlay transforms ───
  const heroOpacity = useTransform(smoothProgress, [0, 0.06, 0.14], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.14], [0, -80]);

  const f1Opacity = useTransform(smoothProgress, [0.17, 0.24, 0.36, 0.43], [0, 1, 1, 0]);
  const f1Y = useTransform(smoothProgress, [0.17, 0.24, 0.36, 0.43], [60, 0, 0, -60]);

  const f2Opacity = useTransform(smoothProgress, [0.46, 0.53, 0.66, 0.73], [0, 1, 1, 0]);
  const f2Y = useTransform(smoothProgress, [0.46, 0.53, 0.66, 0.73], [60, 0, 0, -60]);

  const ctaOpacity = useTransform(smoothProgress, [0.76, 0.86, 1], [0, 1, 1]);
  const ctaY = useTransform(smoothProgress, [0.76, 0.86], [60, 0]);
  const ctaScale = useTransform(smoothProgress, [0.76, 0.86], [0.95, 1]);

  return (
    <>
      {/* ═══ Loading Overlay ═══ */}
      {!loaded && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]">
          <div className="flex flex-col items-center gap-8">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-white/5" />
              <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-transparent border-t-orange-500 animate-spin-slow" />
            </div>
            <div className="flex flex-col items-center gap-3">
              <span className="text-2xl font-bold tracking-[0.3em] text-gradient-orange">FANTA</span>
              <span className="text-xs tracking-[0.2em] uppercase text-white/30">Loading Experience</span>
            </div>
            <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-200"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <span className="text-[10px] tracking-widest text-white/20 tabular-nums">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>
      )}

      {/* ═══ Main Scroll Container ═══ */}
      <div ref={containerRef} className="relative h-[400vh]">
        {/* Sticky Canvas */}
        <canvas
          ref={canvasRef}
          className="sticky top-0 left-0 w-full h-screen z-0 block"
          style={{ background: "#050505" }}
        />

        {/* ═══ Text Overlays ═══ */}
        {loaded && (
          <div className="absolute inset-0 z-10 pointer-events-none">

            {/* HERO */}
            <motion.div
              className="sticky top-0 h-screen flex items-center justify-center"
              style={{ opacity: heroOpacity, y: heroY }}
            >
              <div className="text-center px-6 max-w-4xl">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                  <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-400">
                    100% Orange Sensation
                  </span>
                </motion.div>

                <motion.h1
                  className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-6"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-white/90 block">Taste</span>
                  <span className="text-white/90 block">The <span className="text-gradient-orange">Sensation</span></span>
                </motion.h1>

                <motion.p
                  className="text-base md:text-lg text-white/40 max-w-md mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Scroll down to experience the refreshing journey
                </motion.p>

                <motion.div
                  className="mt-12 flex flex-col items-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                >
                  <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
                    <motion.div
                      className="w-0.5 h-2 rounded-full bg-orange-500"
                      animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <span className="text-[10px] tracking-[0.2em] text-white/20 uppercase">Scroll</span>
                </motion.div>
              </div>
            </motion.div>

            {/* FEATURE 1 */}
            <motion.div
              className="sticky top-0 h-screen flex items-center"
              style={{ opacity: f1Opacity, y: f1Y }}
            >
              <div className="px-8 md:px-16 lg:px-24 max-w-xl">
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-orange-400/80 mb-4 block">The Ingredients</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white/90 leading-[1.1] mb-5">
                  Crafted With <span className="text-gradient-orange">Real Oranges</span>
                </h2>
                <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-sm">
                  Made with 100% real orange juice extract from sun-drenched Mediterranean groves.
                </p>
                <div className="flex items-baseline gap-3 mt-8">
                  <span className="text-5xl font-black text-gradient-orange">100%</span>
                  <span className="text-sm text-white/30 tracking-wider uppercase">Real Juice</span>
                </div>
              </div>
            </motion.div>

            {/* FEATURE 2 */}
            <motion.div
              className="sticky top-0 h-screen flex items-center justify-end"
              style={{ opacity: f2Opacity, y: f2Y }}
            >
              <div className="px-8 md:px-16 lg:px-24 max-w-xl text-right">
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-orange-400/80 mb-4 block">The Experience</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white/90 leading-[1.1] mb-5">
                  Refreshing Fizz, <span className="text-gradient-orange">Ice Cold</span>
                </h2>
                <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-sm ml-auto">
                  Perfectly calibrated carbonation meets Italian heritage. Best served at 4°C.
                </p>
                <div className="flex items-baseline gap-3 mt-8 justify-end">
                  <span className="text-5xl font-black text-gradient-orange">4°C</span>
                  <span className="text-sm text-white/30 tracking-wider uppercase">Perfect Temp</span>
                </div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              className="sticky top-0 h-screen flex items-center justify-center"
              style={{ opacity: ctaOpacity, y: ctaY, scale: ctaScale }}
            >
              <div className="text-center px-6 max-w-2xl pointer-events-auto">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-400">
                  🔥 Limited Edition
                </span>
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white/90 mb-6 leading-[0.95]">
                  Grab <span className="text-gradient-orange">Yours</span>
                </h2>
                <p className="text-base md:text-lg text-white/40 max-w-md mx-auto mb-10 leading-relaxed">
                  Experience Fanta Aranciata — the iconic orange sensation loved by millions worldwide.
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full text-white font-semibold text-sm tracking-wide shadow-[0_4px_24px_rgba(249,115,22,0.4)] hover:shadow-[0_8px_40px_rgba(249,115,22,0.5)] hover:scale-105 transition-all duration-300 cursor-pointer">
                    Buy Now — $1.99
                  </button>
                  <button className="px-8 py-4 glass-strong rounded-full text-white/80 font-semibold text-sm tracking-wide hover:bg-white/10 hover:scale-105 transition-all duration-300 cursor-pointer">
                    Find a Store
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </>
  );
}
