"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin, Milestone } from "lucide-react";

const EXPERIENCES = [
  {
    id: 1,
    role: "Frontend Engineer",
    company: "YogSathi",
    location: "Remote",
    period: "2026",
    achievements: [
      "Developed and optimized high-performance responsive web interfaces for YogSathi using modern Next.js and TypeScript practices.",
      "Engineered reusable UI component architectures, interactive workout routines, and seamless state management flows."
    ]
  },
  {
    id: 2,
    role: "Frontend Developer & Market Analysis Intern",
    company: "Talking Crook Pvt. Ltd.",
    location: "Remote",
    period: "May 2026 – Jul 2026",
    achievements: [
      "Built responsive, accessible client-facing dashboards and product web modules using modern frontend stacks.",
      "Collaborated closely with cross-functional product teams in an Agile development environment to refine UI/UX and feature delivery."
    ]
  },
  {
    id: 3,
    role: "Prompt Engineer Intern",
    company: "JCRM",
    location: "Remote",
    period: "May 2026 – Jun 2026",
    achievements: [
      "Designed and evaluated advanced prompt architectures and contextual chains to improve LLM generation accuracy and reliability.",
      "Assisted in developing specialized enterprise AI tooling and autonomous agent workflows."
    ]
  }
];

const EDUCATION = [
  {
    id: 1,
    institution: "Maharishi University of Information and Technology",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    location: "Lucknow, Uttar Pradesh",
    period: "Aug 2023 – Jun 2027",
    details: "Core focus on Data Structures, Cloud Computing, Distributed Systems, and AI."
  },
  {
    id: 2,
    institution: "Subhash Chandra Bose School",
    degree: "Senior Secondary Education (Class XII)",
    location: "Lucknow, Uttar Pradesh",
    period: "Mar 2021 – Mar 2022",
    details: "Science & Mathematics concentration with distinction."
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-28 bg-transparent relative z-10">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#ffd166]/30 text-[#ffd166] text-xs font-mono mb-4">
            <Milestone className="w-3.5 h-3.5" />
            <span>Gate IV · The Chronicle Path</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-black text-white uppercase tracking-wider">
            Career Journey &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd166] via-amber-200 to-[#ff758f]">Education</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="p-3 rounded-2xl bg-black/60 border border-[#ffd166]/30 text-[#ffd166] shadow-md">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide">Industry Experience</h3>
            </div>

            <div className="space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div 
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-black/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#ffd166]/40 transition-all duration-300 group shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1">
                    <h4 className="font-bold text-white text-lg group-hover:text-[#ffd166] transition-colors">{exp.role}</h4>
                    <span className="text-xs font-mono text-[#ffd166] font-semibold">{exp.period}</span>
                  </div>
                  <div className="text-white/80 font-medium text-sm mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ffd166]" />
                    <span>{exp.company}</span>
                    <span className="text-[#a1a1aa] text-xs">({exp.location})</span>
                  </div>

                  <ul className="space-y-2 text-xs text-[#a1a1aa] leading-relaxed">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#ffd166] mt-0.5">✦</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="p-3 rounded-2xl bg-black/60 border border-[#ff758f]/30 text-[#ff758f] shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide">Academic Foundation</h3>
            </div>

            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <motion.div 
                  key={edu.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-black/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#ff758f]/40 transition-all duration-300 group shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1">
                    <h4 className="font-bold text-white text-lg group-hover:text-[#ff758f] transition-colors">{edu.degree}</h4>
                    <span className="text-xs font-mono text-[#ff758f] font-semibold">{edu.period}</span>
                  </div>
                  <div className="text-white/80 font-medium text-sm mb-2">{edu.institution}</div>
                  
                  <div className="flex items-center gap-2 text-xs text-[#a1a1aa] font-mono mb-3">
                    <MapPin className="w-3.5 h-3.5 text-gray-500" />
                    <span>{edu.location}</span>
                  </div>
                  
                  <p className="text-xs text-[#a1a1aa] leading-relaxed">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
