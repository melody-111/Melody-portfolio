"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    id: 1,
    title: "The Co-Pilot (Personal Jarvis)",
    description: "An advanced autonomous personal AI that lives locally on my machine — responds dynamically to spoken commands and handles system tasks seamlessly.",
    image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?auto=format&fit=crop&q=80&w=800",
    tags: ["Local LLM", "Python", "Voice AI", "Automation"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2026"
  },
  {
    id: 2,
    title: "AI Calling Agent",
    description: "An autonomous conversational voice AI agent that handles inbound/outbound calls, negotiates appointment bookings, and processes intent in real-time.",
    image: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?auto=format&fit=crop&q=80&w=800",
    tags: ["Voice AI", "Telephony", "NLP", "Python"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2026"
  },
  {
    id: 3,
    title: "DevOps Monitoring & Cloud Deployment Setup",
    description: "Configured AWS cloud infrastructure, containerized microservices with Docker, and provisioned automated infrastructure using Terraform and Grafana telemetry.",
    image: "/images/project_devops.jpg",
    tags: ["AWS", "Docker", "Terraform", "Grafana"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  },
  {
    id: 4,
    title: "AI Timetable Scheduler (SIH 2025)",
    description: "Built a full-stack automated timetable scheduling engine for universities with conflict-resolution algorithms and MongoDB integration.",
    image: "/images/project_timetable.jpg",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  },
  {
    id: 5,
    title: "EduSync — E-Learning Platform",
    description: "A comprehensive e-learning management platform with live virtual classrooms, real-time analytics, and role-based student/teacher access.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "React Native", "AWS", "WebRTC"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  },
  {
    id: 6,
    title: "Musico",
    description: "A sleek, high-performance web audio streaming application with offline caching, smooth animations, and curated playlists.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Node.js", "Audio API", "UI/UX"],
    github: "https://github.com/melody-111",
    live: "https://musico-six.vercel.app/",
    year: "2025"
  },
  {
    id: 7,
    title: "YogSathi",
    description: "A wellness and yoga web portal featuring interactive posture guidance, daily progress logs, and responsive community features.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/melody-111",
    live: "https://yogsathi-2-0-frontend.vercel.app/",
    year: "2025"
  },
  {
    id: 8,
    title: "Suhani Enterprises ERP",
    description: "An enterprise B2B inventory tracking and supply chain dashboard built for high-throughput transactional reporting.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
    tags: ["B2B", "Dashboard", "ERP", "React"],
    github: "https://github.com/melody-111",
    live: "https://suhani-website-frontend-seven.vercel.app/",
    year: "2024"
  },
  {
    id: 9,
    title: "Autonomous (AIVA)",
    description: "An agentic AI workflow execution framework that automates complex multi-step research and data gathering tasks.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    tags: ["Agentic AI", "Workflow", "Python", "Enterprise"],
    github: "https://github.com/melody-111",
    live: "https://aiva-frontend-vert.vercel.app/",
    year: "2024"
  },
  {
    id: 10,
    title: "Personal Meeting Scheduler",
    description: "An automated calendar assistant syncing Google & Outlook calendars with intelligent slot negotiation algorithms.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    tags: ["Calendar API", "AI", "Node.js"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 11,
    title: "Tre Cab Booking",
    description: "A real-time ride hailing web app prototype featuring live geolocation mapping and dynamic driver matching.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Maps API", "Node.js"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 12,
    title: "Automated Lead Generator",
    description: "An automated web intelligence pipeline that extracts, verifies, and scores enterprise leads with AI enrichment.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    tags: ["Scraping", "AI Outreach", "Python"],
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
      transition={{ delay: (index % 4) * 0.1 }}
      onMouseMove={handleMouseMove}
      className="group relative bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#ffd166]/50 transition-all duration-500 shadow-xl"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 z-20"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 209, 102, 0.18),
              transparent 80%
            )
          `,
        }}
      />
      {/* Image Header */}
      <div className="relative w-full h-48 overflow-hidden bg-black z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80" />
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-all duration-700"
        />
        
        {/* Action Button Badges */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          {project.github && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 bg-black/70 backdrop-blur-md border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-[#ffd166] hover:text-black transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
          )}
          {project.live && project.live !== "#" && (
            <a 
              href={project.live} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 bg-black/70 backdrop-blur-md border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-[#ffd166] hover:text-black transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="absolute bottom-3 left-4 z-20">
          <span className="text-[10px] font-mono font-bold text-[#ffd166] uppercase tracking-wider bg-black/60 px-2.5 py-1 rounded-md border border-[#ffd166]/30">
            {project.year}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 relative z-10 bg-black/40 rounded-b-2xl">
        <h3 className="text-xl font-bold text-white group-hover:text-[#ffd166] transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-[#a1a1aa] text-xs leading-relaxed mb-5 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-white/80 rounded-full">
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
    <section id="projects" className="bg-transparent text-white relative py-28">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-6 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#ffd166]/30 text-[#ffd166] text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gate V · The Forge of Creations</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter uppercase leading-[0.9]">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd166] via-amber-200 to-[#ff758f]">Projects</span>
            </h2>
          </div>
          <a href="/projects" className="text-xs font-mono text-[#ffd166] hover:text-white uppercase tracking-widest bg-black/50 px-4 py-2 rounded-full border border-white/10">
            View All Archives →
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
