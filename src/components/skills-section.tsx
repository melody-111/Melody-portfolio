"use client";

import { motion } from "framer-motion";
import { 
  SiDocker, SiKubernetes, SiTerraform, SiNextdotjs, SiReact, 
  SiTailwindcss, SiTypescript, SiNodedotjs, SiMongodb, SiRedis, SiGrafana
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { Terminal, Code2, Network, BrainCircuit, Box, ShieldCheck, Bot } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "DevOps & Cloud",
    icon: <Network className="w-6 h-6 text-tech-orange" />,
    skills: [
      { name: "AWS", icon: <FaAws /> },
      { name: "Docker", icon: <SiDocker /> },
      { name: "Kubernetes", icon: <SiKubernetes /> },
      { name: "Terraform", icon: <SiTerraform /> },
      { name: "Grafana", icon: <SiGrafana /> },
      { name: "CI/CD", icon: <Box /> },
    ]
  },
  {
    title: "AI & Automation",
    icon: <BrainCircuit className="w-6 h-6 text-tech-blue" />,
    skills: [
      { name: "Prompt Eng", icon: <Terminal /> },
      { name: "Context Eng", icon: <Code2 /> },
      { name: "Gen AI", icon: <Bot /> },
      { name: "AI Agents", icon: <BrainCircuit /> },
      { name: "Workflow Auto", icon: <Box /> },
      { name: "System Design", icon: <ShieldCheck /> },
    ]
  },
  {
    title: "Full-Stack Dev",
    icon: <Code2 className="w-6 h-6 text-emerald-green" />,
    skills: [
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "React", icon: <SiReact /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Tailwind", icon: <SiTailwindcss /> },
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "MongoDB / Redis", icon: <SiRedis /> },
    ]
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tech-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-tech-orange/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-blue to-tech-blue">Arsenal</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tools and technologies I use to build robust, scalable, and intelligent systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-[#121212]/60 backdrop-blur-xl border border-[#262626]/50 rounded-2xl p-8 hover:border-[#262626] transition-all duration-300 group"
            >
              <div className="flex flex-col items-center gap-4 mb-8 border-b border-border/50 pb-4">
                <div className="p-3 bg-[#1A1A1A] rounded-lg border border-[#262626] group-hover:border-tech-blue/50 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white tracking-wide text-center">{category.title}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: (idx * 0.2) + (sIdx * 0.1),
                      type: "spring"
                    }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="flex flex-col items-center justify-center p-4 bg-[#1A1A1A]/50 rounded-xl border border-[#262626]/30 hover:border-tech-blue/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all cursor-default group/skill"
                  >
                    <div className="text-3xl text-muted-foreground group-hover/skill:text-white transition-colors mb-2">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-mono font-medium text-gray-400 group-hover/skill:text-white text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
