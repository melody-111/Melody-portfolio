"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    // Disable scroll during splash
    document.body.style.overflow = "hidden";
    
    // Signature drawing animation lasts about 3 seconds, then we fade out
    const timer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(() => {
        document.body.style.overflow = "";
        onComplete();
      }, 800); // allow fade out to finish
    }, 3500);
    
    return () => {
      document.body.style.overflow = "";
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isAnimating ? 1 : 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
    >
      {/* Signature SVG Tracing Animation */}
      <motion.svg
        width="400"
        height="120"
        viewBox="0 0 400 120"
        className="w-64 md:w-96"
      >
        <motion.path
          d="M 50,80 C 50,20 120,20 120,60 C 120,100 80,100 80,60 C 80,20 160,20 160,80 C 160,110 200,110 200,80 C 200,40 250,40 250,80 C 250,110 320,110 320,70"
          fill="transparent"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
        />
        <motion.text
          x="180"
          y="110"
          fill="white"
          fontSize="24"
          fontFamily="inherit"
          fontWeight="bold"
          letterSpacing="4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="font-heading uppercase tracking-widest"
        >
          Sudhanshu
        </motion.text>
      </motion.svg>
    </motion.div>
  );
}
