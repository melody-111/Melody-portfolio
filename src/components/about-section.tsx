"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Shield, Terminal, Cpu } from "lucide-react";

export function AboutSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  return (
    <section id="about" ref={containerRef} className="py-32 bg-transparent text-[#f4f4f5] relative overflow-hidden">
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row gap-16 md:gap-24">
        {/* Left Column - Heading */}
        <div className="w-full md:w-1/3">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="sticky top-32"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-[#ffd166]/30 text-[#ffd166] text-xs font-mono mb-6">
              <Compass className="w-3.5 h-3.5" />
              <span>Gate III · The Sanctuary</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter leading-[0.9] mb-4 text-white">
              PHILOSOPHY <br />
              <span className="text-[#ffd166]">&amp; VISION</span>
            </h2>
            <p className="text-[#a1a1aa] uppercase tracking-widest text-xs font-mono">
              ENGINEERING FOR RESILIENCE
            </p>
          </motion.div>
        </div>

        {/* Right Column - Massive Text & Pillars */}
        <div className="w-full md:w-2/3 flex flex-col justify-center">
          <motion.div 
            style={{ y }}
            className="max-w-3xl"
          >
            <motion.h3 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: { transition: { staggerChildren: 0.04 } },
                hidden: {}
              }}
              className="text-2xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight tracking-tight mb-12 flex flex-wrap gap-x-2.5 gap-y-1.5"
            >
              {"I build high-scale cloud infrastructure and autonomous AI systems that remain unshakable under real-world pressure.".split(" ").map((word, i) => (
                <motion.span 
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                  className={word.includes("cloud") || word.includes("autonomous") || word.includes("unshakable") ? "text-[#ffd166] font-extrabold" : ""}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 border-t border-white/10 pt-10">
              <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#ffd166]/40 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#ffd166]/10 border border-[#ffd166]/20 flex items-center justify-center text-[#ffd166] mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <p className="text-lg font-bold text-white mb-2">
                  Cloud &amp; DevOps
                </p>
                <p className="text-[#a1a1aa] text-sm leading-relaxed">
                  Automating scalable Kubernetes &amp; Docker deployments, provisioning with Terraform, and orchestrating robust CI/CD pipelines on AWS.
                </p>
              </div>
              
              <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#ff758f]/40 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-[#ff758f]/10 border border-[#ff758f]/20 flex items-center justify-center text-[#ff758f] mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <p className="text-lg font-bold text-white mb-2">
                  AI &amp; System Architecture
                </p>
                <p className="text-[#a1a1aa] text-sm leading-relaxed">
                  Crafting autonomous voice agents, multi-model RAG context engines, and high-performance React/Next.js interfaces.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <Link 
                href="/about" 
                className="group inline-flex items-center gap-4 text-sm font-mono font-bold uppercase tracking-widest text-[#ffd166] hover:text-white transition-colors"
              >
                <span>Read Full Chronicle</span>
                <div className="w-10 h-10 rounded-full border border-[#ffd166]/40 flex items-center justify-center group-hover:bg-[#ffd166] group-hover:text-black transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
