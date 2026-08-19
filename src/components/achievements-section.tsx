"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Trophy, Award } from "lucide-react";

// ... (keep ACHIEVEMENTS array same)
const ACHIEVEMENTS = [
  {
    id: 1,
    title: "Smart India Hackathon (SIH)",
    role: "Grand Finalist",
    description: "Competed at the national level among top developers across India, demonstrating innovative problem-solving and rapid prototyping skills under extreme pressure.",
    icon: <Trophy className="w-8 h-8 text-cyan-400" />,
    color: "from-cyan-500/20 to-cyan-600/5",
    borderColor: "group-hover:border-cyan-500/50"
  },
  {
    id: 2,
    title: "Khwaja Moinuddin Chishti",
    role: "Innovation & Participation",
    description: "Recognized for outstanding innovation and active participation, showcasing technical leadership and a commitment to building impactful tech solutions.",
    icon: <Award className="w-8 h-8 text-purple-400" />,
    color: "from-purple-500/20 to-purple-600/5",
    borderColor: "group-hover:border-purple-500/50"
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
      transition={{ delay: idx * 0.2 }}
      onMouseMove={handleMouseMove}
      className={`relative bg-[#050505] border border-[#27272a] rounded-[2rem] p-8 overflow-hidden transition-all duration-500 group ${item.borderColor}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(34, 211, 238, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-black/50 backdrop-blur-md rounded-2xl border border-white/5 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            {item.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white tracking-wide">{item.title}</h3>
            <p className="text-sm font-mono text-cyan-400 uppercase mt-1 tracking-widest">{item.role}</p>
          </div>
        </div>
        
        <p className="text-[#a1a1aa] leading-relaxed text-lg">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export function AchievementsSection() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden border-b border-[#27272a]/20">
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white mb-4 uppercase tracking-wider">
            Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Achievements</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
            Recognitions for innovation, technical excellence, and national-level problem solving.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <AchievementCard key={item.id} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
