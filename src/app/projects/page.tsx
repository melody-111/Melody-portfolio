"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ALL_PROJECTS = [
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
    title: "Enterprise DevOps Pipeline",
    description: "A fully automated CI/CD pipeline and cloud architecture designed for high availability, zero-downtime deployments.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=2000",
    tags: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  },
  {
    id: 4,
    title: "Business Reach Out",
    description: "A specialized platform for automating business outreach, streamlining communication, and securing B2B deals efficiently.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000",
    tags: ["React", "TypeScript", "Marketing API"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 5,
    title: "Ediosync Infrastructure",
    description: "Next-generation platform designed to revolutionize educational syncing using cutting-edge AI and seamless cloud infrastructure.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=2000",
    tags: ["Next.js", "AWS", "MongoDB", "AI"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2024"
  },
  {
    id: 6,
    title: "Open Source Utilities",
    description: "A collection of libraries, boilerplate templates, and small utility scripts contributed to the open-source community.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2000",
    tags: ["Open Source", "Next.js", "Tailwind", "React"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2023"
  }
];

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 bg-[#050505] relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[#27272a] rounded-full shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-sm font-mono font-medium text-gray-400">ARCHIVE</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter text-white mb-6 uppercase">
            All <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Projects</span>
          </h1>
          <p className="text-[#a1a1aa] text-xl max-w-2xl leading-relaxed">
            A comprehensive list of my work, including enterprise solutions, AI agents, cloud architectures, and open-source repositories.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ALL_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-[#121212]/50 border border-[#27272a] rounded-3xl overflow-hidden hover:border-orange-500/50 transition-colors"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-video overflow-hidden bg-black">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href={project.github} className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <FaGithub className="w-6 h-6" />
                  </a>
                  <a href={project.live} className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <ExternalLink className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">{project.title}</h3>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">{project.year}</span>
                </div>
                <p className="text-gray-400 mb-8 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-black border border-[#27272a] text-xs font-mono text-gray-300 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
