"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, Sparkles, Cpu, Database } from "lucide-react";

const WORKFLOW_STEPS = [
  { id: 1, title: "Data Ingestion", icon: <Database className="w-5 h-5 text-cyan-400" />, desc: "Scraping, webhook & API aggregation" },
  { id: 2, title: "LLM Processing", icon: <Bot className="w-5 h-5 text-[#ffd166]" />, desc: "Contextual understanding & prompting" },
  { id: 3, title: "Decision Engine", icon: <Cpu className="w-5 h-5 text-[#ff758f]" />, desc: "Rule-based & AI routing logic" },
  { id: 4, title: "Action Execution", icon: <Workflow className="w-5 h-5 text-emerald-400" />, desc: "API triggers & CRM sync" }
];

export function AiSection() {
  return (
    <section id="ai-workflow" className="py-28 bg-transparent relative overflow-hidden z-10">
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#ffd166]/30 text-[#ffd166] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gate VII · AI Automation Systems</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd166] via-amber-200 to-[#ff758f]">Workflow Engine</span>
          </h2>
          <p className="text-[#a1a1aa] text-sm md:text-base max-w-2xl mx-auto">
            End-to-end intelligent pipelines transforming contextual inputs into robust automated business actions.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#ffd166]/30 to-transparent -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative group"
              >
                {/* Node */}
                <div className="relative z-10 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:border-[#ffd166]/50 transition-all duration-300 shadow-xl group-hover:-translate-y-1 transform">
                  <div className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-black border border-[#ffd166]/50 flex items-center justify-center font-mono text-[11px] font-bold text-[#ffd166]">
                    0{step.id}
                  </div>
                  <div className="flex justify-center mb-4 text-gray-400 group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-white text-base mb-1">{step.title}</h3>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed">{step.desc}</p>
                </div>
                
                {/* Animated Arrow (Mobile) */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="md:hidden flex justify-center py-2 text-[#ffd166]/50">
                    ↓
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
