"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section id="about" ref={containerRef} className="py-32 bg-[#ffffff] text-[#09090b] relative overflow-hidden">
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row gap-16 md:gap-32">
        {/* Left Column - Heading */}
        <div className="w-full md:w-1/3">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="sticky top-32"
          >
            <h2 className="text-[10vw] md:text-6xl font-heading font-black uppercase tracking-tighter leading-[0.85] mb-6">
              THE <br /> STUDIO
            </h2>
            <p className="text-[#a1a1aa] uppercase tracking-widest text-sm font-medium">
              EST. 2026
            </p>
          </motion.div>
        </div>

        {/* Right Column - Massive Text */}
        <div className="w-full md:w-2/3 flex flex-col justify-center">
          <motion.div 
            style={{ y }}
            className="max-w-4xl"
          >
            <motion.h3 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
              className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight tracking-tight mb-12 flex flex-wrap gap-x-3 gap-y-2"
            >
              {"I am an entrepreneur and software architect building digital experiences that live at the intersection of design and technology.".split(" ").map((word, i) => (
                <motion.span 
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                  className={word === "design" || word === "technology." ? "text-[#a1a1aa] italic font-serif" : ""}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 border-t border-[#e4e4e7] pt-12">
              <div>
                <p className="text-xl leading-relaxed font-medium mb-6">
                  Founder @ Edusync
                </p>
                <p className="text-[#71717a] leading-relaxed">
                  I revolutionized educational data sync by architecting the entire platform's high-availability cloud infrastructure. I believe in building systems from the ground up that are beautiful, scalable, and intuitive.
                </p>
              </div>
              
              <div>
                <p className="text-xl leading-relaxed font-medium mb-6">
                  Creative Developer
                </p>
                <p className="text-[#71717a] leading-relaxed">
                  Beyond my startup, I craft production-ready systems, from enterprise DevOps pipelines to AI-driven calling agents. Every line of code is written with purpose and aesthetics in mind.
                </p>
              </div>
            </div>

            <div className="mt-16">
              <Link 
                href="/expertise" 
                className="group flex items-center gap-4 text-xl font-bold uppercase tracking-widest"
                data-magnetic
              >
                <span className="group-hover:mr-4 transition-all duration-300">Discover Expertise</span>
                <div className="w-12 h-12 rounded-full border border-[#09090b] flex items-center justify-center group-hover:bg-[#09090b] group-hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
