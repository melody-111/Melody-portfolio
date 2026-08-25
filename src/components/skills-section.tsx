"use client";

import { motion } from "framer-motion";
import { 
  Cloud, Container, FileCode2, Terminal, Settings, Activity, Globe, GitBranch,
  Laptop, Server, Code2, Wand2, Database, Network, ShieldCheck, BrainCircuit, Bot, Box, Sparkles
} from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Cloud & DevOps Infrastructure",
    subtitle: "High-availability, containerization & automated CI/CD",
    icon: <Cloud className="w-6 h-6 text-[#ffd166]" />,
    accent: "border-[#ffd166]/30 group-hover:border-[#ffd166]/60",
    skills: [
      { name: "AWS (EC2, S3, IAM)", icon: <Cloud className="w-4 h-4 text-[#ffd166]" /> },
      { name: "Docker", icon: <Container className="w-4 h-4 text-cyan-400" /> },
      { name: "Terraform (IaC)", icon: <FileCode2 className="w-4 h-4 text-purple-400" /> },
      { name: "Linux Administration", icon: <Terminal className="w-4 h-4 text-emerald-400" /> },
      { name: "CI/CD Pipelines", icon: <Settings className="w-4 h-4 text-blue-400" /> },
      { name: "Grafana & Prometheus", icon: <Activity className="w-4 h-4 text-orange-400" /> },
      { name: "Vercel / Render", icon: <Globe className="w-4 h-4 text-pink-400" /> },
      { name: "Git & GitHub Actions", icon: <GitBranch className="w-4 h-4 text-amber-400" /> }
    ]
  },
  {
    title: "Full-Stack Development",
    subtitle: "Modern responsive web applications & scalable APIs",
    icon: <Laptop className="w-6 h-6 text-cyan-400" />,
    accent: "border-cyan-400/30 group-hover:border-cyan-400/60",
    skills: [
      { name: "React.js / Next.js", icon: <Laptop className="w-4 h-4 text-cyan-400" /> },
      { name: "Node.js / Express", icon: <Server className="w-4 h-4 text-emerald-400" /> },
      { name: "TypeScript / JavaScript", icon: <Code2 className="w-4 h-4 text-blue-400" /> },
      { name: "Python / C++", icon: <Terminal className="w-4 h-4 text-amber-400" /> },
      { name: "Tailwind CSS & Framer", icon: <Wand2 className="w-4 h-4 text-pink-400" /> },
      { name: "MongoDB / PostgreSQL", icon: <Database className="w-4 h-4 text-green-400" /> },
      { name: "REST APIs & WebSockets", icon: <Network className="w-4 h-4 text-purple-400" /> },
      { name: "System Design", icon: <ShieldCheck className="w-4 h-4 text-[#ffd166]" /> }
    ]
  },
  {
    title: "AI Engineering & Agentic Tools",
    subtitle: "Contextual reasoning, LLM pipelines & automation",
    icon: <BrainCircuit className="w-6 h-6 text-[#ff758f]" />,
    accent: "border-[#ff758f]/30 group-hover:border-[#ff758f]/60",
    skills: [
      { name: "Prompt Engineering", icon: <Bot className="w-4 h-4 text-[#ff758f]" /> },
      { name: "RAG Context Pipelines", icon: <Database className="w-4 h-4 text-purple-400" /> },
      { name: "Context Engineering", icon: <Code2 className="w-4 h-4 text-blue-400" /> },
      { name: "Autonomous AI Agents", icon: <BrainCircuit className="w-4 h-4 text-[#ffd166]" /> },
      { name: "Cursor AI & Dev Tools", icon: <Wand2 className="w-4 h-4 text-cyan-400" /> },
      { name: "LLM Workflows & APIs", icon: <Box className="w-4 h-4 text-amber-400" /> },
      { name: "Voice & Speech AI", icon: <Activity className="w-4 h-4 text-emerald-400" /> },
      { name: "Vector Databases", icon: <Database className="w-4 h-4 text-pink-400" /> }
    ]
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-28 bg-transparent relative z-10">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#ffd166]/30 text-[#ffd166] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gate VI · The Armory of Masteries</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-wider">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd166] via-amber-200 to-[#ff758f]">Capabilities</span>
          </h2>
          <p className="text-[#a1a1aa] text-sm md:text-base max-w-2xl mx-auto mt-2">
            Comprehensive skill matrix across cloud architecture, modern full-stack development, and agentic artificial intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`bg-black/60 backdrop-blur-md p-6 rounded-3xl border ${cat.accent} transition-all duration-300 group shadow-xl flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg tracking-tight">{cat.title}</h3>
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-xs mb-6 font-mono">{cat.subtitle}</p>

                <div className="grid grid-cols-1 gap-2.5">
                  {cat.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-colors"
                    >
                      <div className="shrink-0">{skill.icon}</div>
                      <span className="text-xs font-mono font-medium text-white/90">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
