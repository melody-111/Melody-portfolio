"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function VideoSection() {
  return (
    <section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Light Technical Blueprint Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #262626 1px, transparent 1px),
            linear-gradient(to bottom, #262626 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[#262626] rounded-full shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-tech-blue animate-pulse" />
            <span className="text-sm font-mono font-medium text-gray-400">SYSTEMS IN ACTION</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 tracking-tight">
            Watch The <span className="text-tech-blue">Architecture</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Live demonstrations of my AI Calling Agents and Automated Pipeline deployments.
          </p>
        </motion.div>

        {/* Video Player Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-[#262626] shadow-2xl bg-[#121212] group cursor-pointer">
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors z-10" />
            
            {/* Placeholder Image for Video */}
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000" 
              alt="Video Thumbnail"
              className="w-full h-full object-cover grayscale opacity-60"
            />
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-24 h-24 bg-[#121212]/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform border border-[#262626]">
                <Play className="w-10 h-10 text-tech-blue ml-2" />
              </div>
            </div>

            {/* Video Label */}
            <div className="absolute bottom-6 left-6 z-20 bg-[#121212]/90 backdrop-blur-sm px-6 py-3 rounded-xl shadow-lg border border-[#262626]">
              <h3 className="font-bold text-white">AI Lead Generation Demo</h3>
              <p className="text-sm text-gray-400">Autonomous Calling Agent in Action</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
