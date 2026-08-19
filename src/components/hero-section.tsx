"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";


export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Basic scroll parallax for the text
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[100vh] w-full bg-transparent overflow-hidden flex flex-col justify-between pt-32 pb-12"
    >

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 z-10 opacity-[0.04] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />

      {/* Top Section */}
      <div className="container mx-auto px-4 md:px-8 relative z-20 flex justify-between items-start mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-sm"
        >
          <p className="text-yellow-400/80 text-sm uppercase tracking-widest leading-relaxed font-medium">
            Front-end, Prompt Engineering, <br /> Context Engineering, <br /> and System Design <br /> based in India.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden md:flex gap-4 items-center"
        >
          <div className="w-12 h-[1px] bg-red-500/50" />
          <span className="text-red-400/80 text-sm uppercase tracking-widest font-medium">Scroll to explore</span>
        </motion.div>
      </div>

      {/* Center/Main Typography */}
      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-4 md:px-8 relative z-20 flex-1 flex flex-col items-center justify-center pointer-events-none"
      >
        <h1 className="text-[15vw] md:text-[14vw] font-heading font-black tracking-tighter text-[#ffffff] leading-[0.8] uppercase select-none mix-blend-difference text-center w-full">
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-red-600"
          >
            Sudhanshu
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="block md:ml-32 text-[#a1a1aa] stroke-text relative"
          >
            Sonkar
          </motion.span>
        </h1>
      </motion.div>

      {/* Bottom Section */}
      <div className="container mx-auto px-4 md:px-8 relative z-20 flex justify-between items-end pb-8 pointer-events-none">
        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-4 group pointer-events-auto"
        >
          <div className="w-16 h-16 rounded-full border border-yellow-500/30 flex items-center justify-center group-hover:border-yellow-400 transition-colors overflow-hidden bg-black/50 backdrop-blur-md">
            <ArrowDownRight className="w-6 h-6 text-yellow-400/70 group-hover:text-yellow-400 transition-colors group-hover:translate-x-1 group-hover:translate-y-1" />
          </div>
          <span className="text-sm uppercase tracking-widest font-medium text-yellow-50">View Projects</span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-right pointer-events-auto"
        >
          <span className="text-xs text-red-400/70 uppercase tracking-widest font-mono">Available for<br />freelance</span>
        </motion.div>
      </div>
    </div>
  );
}
