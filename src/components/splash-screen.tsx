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
      {/* Signature Text Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="flex items-center justify-center"
      >
        <svg width="100%" height="200" viewBox="0 0 1000 200" className="max-w-4xl">
          <motion.text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontFamily: "'Dancing Script', cursive" }}
            className="text-7xl md:text-8xl tracking-wider font-bold"
            fill="transparent"
            stroke="white"
            strokeWidth="3"
            initial={{ strokeDasharray: "1000", strokeDashoffset: "1000", fill: "transparent" }}
            animate={{ 
              strokeDashoffset: 0,
              fill: ["transparent", "transparent", "white"] // fills with white at the end
            }}
            transition={{ 
              strokeDashoffset: { duration: 2.5, ease: "easeInOut" },
              fill: { duration: 3, ease: "easeIn", times: [0, 0.8, 1] }
            }}
          >
            Sudhanshu Sonkar
          </motion.text>
        </svg>
      </motion.div>
    </motion.div>
  );
}
