"use client";

import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    id: 1,
    title: "The Co-Pilot (Personal Jarvis)",
    description: "An advanced autonomous personal AI that lives on my computer — listens to every command and performs any possible task locally, acting as my own personal Jarvis.",
    image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?auto=format&fit=crop&q=80&w=800",
    tags: ["Local LLM", "Python", "Voice AI", "Automation"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2026"
  },
  {
    id: 2,
    title: "AI Calling Agent",
    description: "An autonomous conversational AI agent that makes and handles voice calls, books appointments, and responds dynamically to user intent in real-time.",
    image: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?auto=format&fit=crop&q=80&w=800",
    tags: ["Voice AI", "Telephony", "NLP", "Python"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2026"
  },
  {
    id: 3,
    title: "EduSync — E-Learning Platform",
    description: "A full-featured E-Learning platform and mobile app with real-time classes, assignment tracking, and performance analytics for students and educators.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "React Native", "AWS", "WebRTC"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  },
  {
    id: 4,
    title: "Musico",
    description: "A sleek, high-performance music streaming application with personalized recommendations, offline caching, and a beautiful cinematic UI.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Node.js", "Audio API", "UI/UX"],
    github: "https://github.com/melody-111",
    live: "https://musico-six.vercel.app/",
    year: "2025"
  },
  {
    id: 5,
    title: "YogSathi",
    description: "A wellness website dedicated to yoga and mindfulness, featuring guided sessions, progress tracking, and a vibrant community.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "TypeScript", "Community"],
    github: "https://github.com/melody-111",
    live: "https://yogsathi-2-0-frontend.vercel.app/",
    year: "2025"
  },
  {
    id: 6,
    title: "Suhani Enterprises",
    description: "An enterprise-grade ERP and inventory management dashboard providing real-time analytics, stock management, and B2B operations at scale.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
    tags: ["B2B", "Dashboard", "ERP", "React"],
    github: "https://github.com/melody-111",
    live: "https://suhani-website-frontend-seven.vercel.app/",
    year: "2024"
  },
  {
    id: 7,
    title: "Autonomous (AIVA)",
    description: "An autonomous agentic workflow system designed to handle complex, multi-step business tasks without human intervention.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    tags: ["Agentic AI", "Workflow", "Python", "Enterprise"],
    github: "https://github.com/melody-111",
    live: "https://aiva-frontend-vert.vercel.app/",
    year: "2024"
  },
  {
    id: 8,
    title: "Personal Meeting Scheduler",
    description: "An automated calendar tool that syncs across platforms, handles timezone conversions, and uses AI to negotiate meeting times autonomously.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    tags: ["Calendar API", "AI", "Node.js", "Productivity"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 9,
    title: "Tre Cab",
    description: "A modern, scalable cab booking service with real-time GPS tracking, dynamic pricing algorithms, and seamless rider/driver experience.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800",
    tags: ["React Native", "Maps API", "Node.js", "Real-time"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 10,
    title: "Automated Lead Generator",
    description: "An intelligent system that scrapes, qualifies, and engages potential B2B leads automatically using data pipelines and personalized AI outreach.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    tags: ["Scraping", "AI Outreach", "Python", "CRM"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2023"
  }
];


function ProjectCard({ project, index }: { project: any; index: number }) {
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
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className="group relative bg-[#050505] border border-[#27272a] rounded-2xl overflow-hidden hover:border-transparent transition-colors"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 z-20"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(34, 211, 238, 0.4),
              transparent 80%
            )
          `,
        }}
      />
      {/* Compact Image */}
      <div className="relative w-full h-48 overflow-hidden bg-black z-10">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
        />
        
        {/* Overlay Links */}
        <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a href={project.github} className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href={project.live} className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10 bg-[#050505] rounded-b-2xl">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{project.title}</h3>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{project.year}</span>
        </div>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-2 py-1 bg-black border border-[#27272a] text-[10px] font-mono text-gray-300 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-transparent text-white relative">
      <div className="container mx-auto px-4 md:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex justify-between items-end border-b border-[#27272a] pb-6"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter uppercase leading-[0.85]">
            Selected <span className="text-[#a1a1aa]">Works</span>
          </h2>
          <a href="/projects" className="text-sm font-mono text-gray-400 hover:text-white uppercase tracking-widest hidden md:block">
            View Archive →
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <a href="/projects" className="text-sm font-mono text-gray-400 hover:text-white uppercase tracking-widest">
            View Archive →
          </a>
        </div>
      </div>
    </section>
  );
}
