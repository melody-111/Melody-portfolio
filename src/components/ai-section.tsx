"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, Sparkles, Cpu, GitBranch, Database } from "lucide-react";

const WORKFLOW_STEPS = [
  { id: 1, title: "Data Ingestion", icon: <Database />, desc: "Scraping & API aggregation" },
  { id: 2, title: "LLM Processing", icon: <Bot />, desc: "Contextual understanding" },
  { id: 3, title: "Decision Engine", icon: <Cpu />, desc: "Rule-based & AI logic" },
  { id: 4, title: "Action Execution", icon: <Workflow />, desc: "API triggers & CRM sync" }
];

export function AiSection() {
  return (
    <section id="ai-workflow" className="py-32 bg-bg-darkest relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-green/20 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-tech-blue/10 rounded-full border border-tech-blue/30">
              <Sparkles className="w-10 h-10 text-tech-blue" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-blue to-tech-blue">Automation</span> Engine
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Autonomous workflows that transform raw data into intelligent actions.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-[#262626]/50 -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="relative group"
              >
                {/* Node */}
                <div className="relative z-10 bg-[#121212] border-2 border-[#262626]/50 rounded-xl p-6 text-center hover:border-tech-blue/50 transition-colors duration-300 shadow-xl group-hover:shadow-[0_0_30px_rgba(0,123,255,0.15)] group-hover:-translate-y-2 transform">
                  <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#262626] flex items-center justify-center font-mono text-xs font-bold text-tech-blue">
                    0{step.id}
                  </div>
                  <div className="flex justify-center mb-4 text-gray-400 group-hover:text-tech-blue transition-colors">
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
                
                {/* Animated Arrow (Mobile) */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="md:hidden flex justify-center py-4 text-emerald-green/50">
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
