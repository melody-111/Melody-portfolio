"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Trophy, Award, Sparkles, ShieldAlert } from "lucide-react";

const ACHIEVEMENTS = [
  {
    id: 1,
    title: "Smart India Hackathon (SIH) 2025",
    role: "Grand Finalist",
    description: "Qualified through multiple national evaluation rounds and represented the institute at the 2025 Grand Finale. Designed and deployed full-stack rapid prototypes under extreme time constraints.",
    icon: <Trophy className="w-8 h-8 text-[#ffd166]" />,
    badge: "National Level",
    color: "from-[#ffd166]/20 to-[#c1121f]/5",
    borderColor: "group-hover:border-[#ffd166]/60",
    glowColor: "rgba(255, 209, 102, 0.2)"
  },
  {
    id: 2,
    title: "Python for DevOps",
    role: "Professional Certification",
    description: "Mastered Python infrastructure automation, server scripting, CI/CD integrations, and Linux DevOps workflows.",
    icon: <Award className="w-8 h-8 text-cyan-400" />,
    badge: "Automation",
    color: "from-cyan-500/20 to-blue-600/5",
    borderColor: "group-hover:border-cyan-400/60",
    glowColor: "rgba(34, 211, 238, 0.2)"
  },
  {
    id: 3,
    title: "Grafana Infrastructure Monitoring",
    role: "Professional Certification",
    description: "Specialized in cloud observability, real-time metrics telemetry, Prometheus integrations, and customized dashboard architectures.",
    icon: <Award className="w-8 h-8 text-emerald-400" />,
    badge: "Observability",
    color: "from-emerald-500/20 to-teal-600/5",
    borderColor: "group-hover:border-emerald-400/60",
    glowColor: "rgba(52, 211, 153, 0.2)"
  },
  {
    id: 4,
    title: "Google Prompting Essentials",
    role: "Professional Certification",
    description: "Certified by Google in prompt architecture, LLM parameter optimization, multi-turn context engineering, and autonomous agent workflows.",
    icon: <Award className="w-8 h-8 text-amber-400" />,
    badge: "AI Engineering",
    color: "from-amber-500/20 to-orange-600/5",
    borderColor: "group-hover:border-amber-400/60",
    glowColor: "rgba(251, 191, 36, 0.2)"
  }
];

function AchievementCard({ item, idx }: { item: any, idx: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.15 }}
      onMouseMove={handleMouseMove}
      className={`relative bg-black/60 backdrop-blur-md border border-white/10 rounded-3xl p-8 overflow-hidden transition-all duration-500 group ${item.borderColor} shadow-xl`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              ${item.glowColor},
              transparent 80%
            )
          `,
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="p-3.5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group-hover:scale-110 transition-transform duration-500 shadow-md">
              {item.icon}
            </div>
            <span className="text-[11px] font-mono font-semibold text-white/80 bg-white/10 px-3 py-1 rounded-full border border-white/15 uppercase tracking-wider">
              {item.badge}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold text-white tracking-tight mb-1 group-hover:text-[#ffd166] transition-colors">{item.title}</h3>
          <p className="text-xs font-mono text-[#ffd166] uppercase tracking-widest mb-4">{item.role}</p>
        </div>
        
        <p className="text-[#a1a1aa] leading-relaxed text-sm">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export function AchievementsSection() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden border-b border-white/5">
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
            <span>Gate II · Bastion of Triumphs</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-wider">
            Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd166] via-amber-200 to-[#ff758f]">Honors</span>
          </h2>
          <p className="text-[#a1a1aa] text-base md:text-lg max-w-2xl mx-auto">
            National-level hackathons, cloud observability distinctions, and certified engineering proficiencies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <AchievementCard key={item.id} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
