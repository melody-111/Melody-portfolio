"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { useRef } from "react";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll parallax for text layers
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[100vh] w-full bg-transparent overflow-hidden flex flex-col justify-between pt-32 pb-12"
    >
      {/* Noise Overlay */}
      <div
        className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />

      {/* Top Header Badge Row */}
      <div className="container mx-auto px-4 md:px-8 relative z-20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#ffd166]/30 shadow-[0_0_15px_rgba(255,209,102,0.15)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#ffd166] animate-pulse" />
          <span className="text-xs font-mono font-medium text-[#ffd166] tracking-widest uppercase">
            万里长城 · Gate I: The Ascent
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:flex items-center gap-3 text-xs font-mono text-[#a1a1aa] uppercase tracking-widest"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#ffd166]" />
          <span>Cloud & DevOps · AI & System Design</span>
        </motion.div>
      </div>

      {/* Center Main Typography */}
      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-4 md:px-8 relative z-20 flex-1 flex flex-col items-center justify-center pointer-events-none my-auto"
      >
        <div className="text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 inline-block"
          >
            <span className="text-sm md:text-base font-mono uppercase tracking-[0.3em] text-[#ffd166]/90 font-medium">
              Architecting Resilient Cloud Infrastructure & AI Systems
            </span>
          </motion.div>

          <h1 className="text-[13vw] md:text-[10vw] font-heading font-black tracking-tighter text-[#ffffff] leading-[0.85] uppercase select-none text-center w-full drop-shadow-2xl">
            <motion.span
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#ffffff]"
            >
              Sudhanshu
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#f4f4f5] tracking-tight"
            >
              Sonkar
            </motion.span>
          </h1>
        </div>
      </motion.div>

      {/* Bottom Section */}
      <div className="container mx-auto px-4 md:px-8 relative z-20 flex justify-between items-end pb-8 pointer-events-none">
        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-4 group pointer-events-auto"
        >
          <div className="w-14 h-14 rounded-full border border-[#ffd166]/40 flex items-center justify-center group-hover:border-[#ffd166] group-hover:bg-[#ffd166]/10 transition-all duration-300 overflow-hidden bg-black/60 backdrop-blur-md shadow-lg">
            <ArrowDownRight className="w-5 h-5 text-[#ffd166] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-widest font-bold text-white group-hover:text-[#ffd166] transition-colors">
              Explore Creations
            </span>
            <span className="text-[10px] font-mono text-[#a1a1aa] uppercase tracking-wider">
              Scroll Down Along The Wall
            </span>
          </div>
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-right pointer-events-auto bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10"
        >
          <div className="flex items-center gap-2 justify-end mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs text-white font-bold uppercase tracking-wider">Open for Opportunities</span>
          </div>
          <span className="text-[11px] text-[#a1a1aa] font-mono">DevOps · AI · Full-Stack</span>
        </motion.div>
      </div>
    </div>
  );
}
