"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";

export function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div 
      ref={containerRef}
      className="relative min-h-[100vh] w-full bg-[#09090b] overflow-hidden flex flex-col justify-between pt-32 pb-12"
    >
      {/* Noise Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />
      
      {/* Top Section */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 flex justify-between items-start mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-sm"
        >
          <p className="text-[#a1a1aa] text-sm uppercase tracking-widest leading-relaxed font-medium">
            Creative Developer & <br /> Systems Architect based <br /> in India.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden md:flex gap-4 items-center"
        >
          <div className="w-12 h-[1px] bg-[#27272a]" />
          <span className="text-[#a1a1aa] text-sm uppercase tracking-widest font-medium">Scroll to explore</span>
        </motion.div>
      </div>

      {/* Center/Main Typography */}
      <motion.div 
        style={{ y, opacity }}
        className="container mx-auto px-4 md:px-8 relative z-10 flex-1 flex flex-col justify-center"
      >
        <h1 className="text-[12vw] md:text-[14vw] font-heading font-black tracking-tighter text-[#ffffff] leading-[0.8] uppercase select-none mix-blend-difference">
          <motion.span 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            Sudhanshu
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="block text-right pr-4 md:pr-12 text-[#a1a1aa]"
          >
            Sonkar
          </motion.span>
        </h1>
      </motion.div>

      {/* Floating Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/4 right-[10%] md:right-[20%] z-20 w-48 md:w-72 aspect-[3/4] overflow-hidden rounded-sm"
        data-magnetic
      >
        <div className="absolute inset-0 bg-black/20 z-10 group-hover:opacity-0 transition-opacity" />
        <img 
          src="https://github.com/melody-111.png" 
          alt="Sudhanshu Sonkar"
          className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
        />
      </motion.div>

      {/* Bottom Section */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 flex justify-between items-end pb-8">
        <motion.a 
          href="#projects"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-4 group"
          data-magnetic
        >
          <div className="w-16 h-16 rounded-full border border-[#27272a] flex items-center justify-center group-hover:border-[#ffffff] transition-colors overflow-hidden">
            <ArrowDownRight className="w-6 h-6 text-[#a1a1aa] group-hover:text-[#ffffff] transition-colors group-hover:translate-x-1 group-hover:translate-y-1" />
          </div>
          <span className="text-sm uppercase tracking-widest font-medium text-[#ffffff]">View Projects</span>
        </motion.a>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-right"
        >
          <span className="text-xs text-[#a1a1aa] uppercase tracking-widest font-mono">Available for<br/>freelance</span>
        </motion.div>
      </div>
    </div>
  );
}
