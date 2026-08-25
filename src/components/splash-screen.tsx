"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isAnimating, setIsAnimating] = useState(true);

  const handleFinish = () => {
    setIsAnimating(false);
    setTimeout(() => {
      document.body.style.overflow = "";
      onComplete();
    }, 600);
  };

  useEffect(() => {
    // Disable scroll during splash
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      handleFinish();
    }, 2800);
    
    return () => {
      document.body.style.overflow = "";
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isAnimating ? 1 : 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      onClick={handleFinish}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070607] cursor-pointer"
    >
      {/* Signature Text Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="flex flex-col items-center justify-center max-w-3xl px-4"
      >
        <svg width="100%" height="160" viewBox="0 0 1000 160" className="w-full">
          <motion.text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontFamily: "'Dancing Script', cursive" }}
            className="text-6xl md:text-8xl tracking-wider font-bold"
            fill="transparent"
            stroke="#ffd166"
            strokeWidth="2.5"
            initial={{ strokeDasharray: "1000", strokeDashoffset: "1000", fill: "transparent" }}
            animate={{ 
              strokeDashoffset: 0,
              fill: ["transparent", "transparent", "#ffd166"]
            }}
            transition={{ 
              strokeDashoffset: { duration: 2.0, ease: "easeInOut" },
              fill: { duration: 2.2, ease: "easeIn", times: [0, 0.7, 1] }
            }}
          >
            Sudhanshu Sonkar
          </motion.text>
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center gap-2 mt-2"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#ffd166]/70">
            万里长城 · The Great Wall Experience
          </span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.5 }}
          className="text-[10px] font-mono text-[#a1a1aa] mt-6 tracking-widest uppercase"
        >
          [ Click anywhere to enter ]
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
