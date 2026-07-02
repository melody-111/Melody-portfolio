"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    id: 1,
    title: "AI Lead Gen & Calling Agent",
    description: "An autonomous AI system for MNCs that generates leads, acts as an automated calling agent, and seamlessly schedules meetings via calendar integration.",
    image: "/ai_calling_agent.png",
    tags: ["OpenAI", "Python", "Twilio", "Next.js", "Calendly API"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2026"
  },
  {
    id: 2,
    title: "Enterprise DevOps Pipeline",
    description: "A fully automated CI/CD pipeline and cloud architecture designed for high availability, zero-downtime deployments, and robust security across AWS.",
    image: "/devops_pipeline.png",
    tags: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    github: "https://github.com/melody-111",
    live: "#",
    year: "2025"
  }
];

function ProjectCard({ project, index }: { project: any; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="relative w-full py-24 md:py-48 flex flex-col group border-b border-[#27272a]/30">
      
      {/* Project Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
        <h3 className="text-4xl md:text-7xl lg:text-8xl font-heading font-black tracking-tighter uppercase leading-[0.85] mix-blend-difference z-20">
          {project.title}
        </h3>
        <div className="flex items-center gap-4 text-[#a1a1aa] font-mono text-sm uppercase tracking-widest z-20">
          <span>{project.year}</span>
          <div className="w-12 h-[1px] bg-[#27272a]" />
          <span>0{index + 1}</span>
        </div>
      </div>

      {/* Edge-to-Edge Image with Parallax */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[#18181b] z-10" data-magnetic>
        <motion.div style={{ y }} className="absolute inset-0 scale-[1.2]">
          <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/10 transition-colors duration-700" />
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
        
        {/* Hover Reveal Actions */}
        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/20 backdrop-blur-sm pointer-events-none">
          <div className="flex gap-8 pointer-events-auto">
            <a href={project.github} className="w-24 h-24 rounded-full bg-[#ffffff] text-[#09090b] flex flex-col items-center justify-center hover:scale-110 transition-transform duration-300">
              <FaGithub className="w-8 h-8 mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Source</span>
            </a>
            <a href={project.live} className="w-24 h-24 rounded-full bg-[#ffffff] text-[#09090b] flex flex-col items-center justify-center hover:scale-110 transition-transform duration-300">
              <ExternalLink className="w-8 h-8 mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Live</span>
            </a>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mt-12 z-20">
        <p className="text-xl md:text-2xl text-[#a1a1aa] max-w-2xl leading-relaxed">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-2 max-w-md justify-start md:justify-end">
          {project.tags.map((tag: string) => (
            <li key={tag} className="font-mono text-xs font-medium text-[#ffffff] px-4 py-2 border border-[#27272a] rounded-full uppercase tracking-wider hover:bg-[#ffffff] hover:text-[#09090b] transition-colors">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#09090b] text-white relative">
      <div className="container mx-auto px-4 md:px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-[10vw] md:text-8xl font-heading font-black tracking-tighter uppercase leading-[0.85] mb-6">
            Selected <br /> <span className="text-[#a1a1aa]">Works</span>
          </h2>
        </motion.div>

        <div className="flex flex-col">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
