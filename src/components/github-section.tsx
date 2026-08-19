"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export function GithubSection() {
  return (
    <section id="github" className="py-32 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <FaGithub className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Open Source <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500">Contributions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Code, infrastructure templates, and automated workflows.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-8 max-w-4xl mx-auto">
          {/* GitHub Stats Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full flex flex-col md:flex-row gap-6 justify-center"
          >
            <img 
              src="https://github-readme-stats.vercel.app/api?username=melody-111&show_icons=true&theme=radical&bg_color=0B1120&title_color=00F0FF&icon_color=00F0FF&text_color=ffffff&border_color=1e293b&hide_border=true" 
              alt="GitHub Stats"
              className="rounded-xl border border-border/50 shadow-2xl hover:scale-105 transition-transform duration-300"
            />
            <img 
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=melody-111&layout=compact&theme=radical&bg_color=0B1120&title_color=00F0FF&text_color=ffffff&border_color=1e293b&hide_border=true" 
              alt="Top Languages"
              className="rounded-xl border border-border/50 shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full mt-8"
          >
            <a 
              href="https://github.com/melody-111" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full py-6 px-8 bg-bg-darker border border-border/50 rounded-xl hover:border-white/20 transition-all group text-center"
            >
              <span className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors flex items-center justify-center gap-3">
                View Full Profile on GitHub <span className="transform group-hover:translate-x-2 transition-transform">→</span>
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
