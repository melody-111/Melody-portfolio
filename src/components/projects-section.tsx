"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    id: 1,
    title: "AI Calling Agent",
    description: "An autonomous AI system for MNCs that acts as an automated calling agent, and seamlessly schedules meetings via calendar integration.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000",
    tags: ["OpenAI", "Python", "Twilio", "Next.js"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2026"
  },
  {
    id: 2,
    title: "AI Lead Generation & Automation",
    description: "Autonomous workflows that scrape data and generate high-quality leads using custom LLM agents and CRM integrations.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000",
    tags: ["AI Agents", "Automations", "Node.js", "CRM"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  },
  {
    id: 3,
    title: "Business Reach Out",
    description: "A specialized platform for automating business outreach, streamlining communication, and securing B2B deals efficiently.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000",
    tags: ["React", "TypeScript", "Marketing API"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 4,
    title: "Open Source GitHub Projects",
    description: "A collection of libraries, boilerplate templates, and small utility scripts contributed to the open-source community.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=2000",
    tags: ["Open Source", "Next.js", "Tailwind"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2023"
  }
];

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-[#18181b] border border-[#27272a] rounded-2xl overflow-hidden hover:border-[#a1a1aa]/50 transition-colors"
    >
      {/* Compact Image */}
      <div className="relative w-full h-48 md:h-64 overflow-hidden bg-black">
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors duration-500 z-10" />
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
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-white group-hover:text-gray-300 transition-colors">{project.title}</h3>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-black px-2 py-1 rounded">{project.year}</span>
        </div>
        <p className="text-sm text-[#a1a1aa] mb-6 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-2 py-1 bg-black border border-[#27272a] text-[10px] font-mono text-gray-300 rounded uppercase">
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
    <section id="projects" className="bg-[#09090b] text-white relative">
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
