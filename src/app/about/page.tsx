"use client";

import { motion } from "framer-motion";
import { Terminal, Code2, Server, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 bg-[#050505] relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[#27272a] rounded-full shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-mono font-medium text-gray-400">ABOUT ME</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter text-white mb-8 uppercase">
            Architecting <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Digital Systems</span>
          </h1>
          <p className="text-[#a1a1aa] text-xl max-w-2xl leading-relaxed">
            I am Sudhanshu Sonkar, a passionate engineer specializing in Front-end Development, Prompt Engineering, Context Engineering, and System Design. I build scalable, high-performance applications that solve real-world problems.
          </p>
        </motion.div>

        {/* What I Do Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {[
            { title: "Front-end Development", icon: <Code2 />, desc: "Crafting beautiful, responsive, and highly interactive user interfaces using modern frameworks like React and Next.js." },
            { title: "Prompt Engineering", icon: <Terminal />, desc: "Designing advanced prompt structures to extract maximum intelligence and accuracy from Large Language Models." },
            { title: "Context Engineering", icon: <DatabaseIcon />, desc: "Building RAG pipelines and context-aware systems that allow AI to understand and act on enterprise data seamlessly." },
            { title: "System Design", icon: <Server />, desc: "Architecting robust, fault-tolerant cloud infrastructure and microservices that scale effortlessly." }
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#121212]/50 backdrop-blur-md border border-[#27272a] p-8 rounded-3xl hover:border-emerald-500/50 hover:bg-[#1a1a1a] transition-all group"
            >
              <div className="w-14 h-14 bg-black border border-[#27272a] rounded-2xl flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform shadow-lg">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Journey / Vision */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#121212] to-black border border-[#27272a] p-8 md:p-16 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">The Vision</h2>
          <p className="text-[#a1a1aa] text-lg leading-relaxed max-w-3xl relative z-10">
            My goal is to bridge the gap between complex engineering concepts and intuitive user experiences. By combining deep technical knowledge of system design with an eye for front-end aesthetics, I aim to build products that aren't just functional, but genuinely enjoyable to use. 
            <br/><br/>
            Whether it's optimizing a database query or fine-tuning a CSS animation, I believe excellence is found in the details.
          </p>
        </motion.div>

      </div>
    </div>
  );
}

function DatabaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
  )
}
