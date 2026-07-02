"use client";

import { motion } from "framer-motion";
import { Rocket, ArrowRight } from "lucide-react";

export function StartupSection() {
  return (
    <section id="startup" className="py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-aws-orange/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aws-orange/10 border border-aws-orange/20 text-aws-orange text-sm font-mono mb-6">
              <Rocket className="w-4 h-4" />
              <span>Founder & Engineer</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              Edio<span className="text-aws-orange">sync</span>
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Founded and built from the ground up, Ediosync is a next-generation platform designed to revolutionize educational syncing using cutting-edge AI and seamless cloud infrastructure.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l-2 border-neon-blue pl-4">
                <div className="text-3xl font-bold text-white mb-1">10x</div>
                <div className="text-sm text-gray-400">Faster Sync Rates</div>
              </div>
              <div className="border-l-2 border-emerald-green pl-4">
                <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                <div className="text-sm text-gray-400">Uptime SLA</div>
              </div>
            </div>
            
            <a href="#" className="inline-flex items-center gap-2 text-white font-bold hover:text-aws-orange transition-colors group">
              Explore Ediosync <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border/50 bg-bg-darker shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-aws-orange/20 to-neon-blue/20 mix-blend-overlay z-10" />
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1200" 
                alt="Ediosync Dashboard"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl z-20" />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 bg-bg-darker border border-border/50 p-4 rounded-xl shadow-xl backdrop-blur-md"
            >
              <div className="text-xs font-mono text-aws-orange mb-1">Status</div>
              <div className="font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-green animate-pulse" />
                Operational
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
