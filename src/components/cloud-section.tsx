"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { useState } from "react";
import { Terminal, Network as LucideNetwork, Server, Database, Zap } from "lucide-react";
import { 
  SiKubernetes, SiTerraform, SiRedis, SiPython, 
  SiLinux, SiHtml5, SiCss, SiJavascript
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

const SKILL_NODES = [
  { id: "redis", label: "Redis", icon: <SiRedis />, color: "text-red-500", bg: "bg-red-600/10", border: "border-red-600/50" },
  { id: "aws", label: "AWS", icon: <FaAws />, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/50" },
  { id: "python", label: "Python", icon: <SiPython />, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/50" },
  { id: "kubernetes", label: "Kubernetes", icon: <SiKubernetes />, color: "text-blue-500", bg: "bg-blue-600/10", border: "border-blue-600/50" },
  { id: "lambda", label: "AWS Lambda", icon: <Zap />, color: "text-orange-500", bg: "bg-orange-600/10", border: "border-orange-600/50" },
  { id: "ec2", label: "Amazon EC2", icon: <Server />, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/50" },
  { id: "s3", label: "Amazon S3", icon: <Database />, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/50" },
  { id: "linux", label: "Linux", icon: <SiLinux />, color: "text-yellow-500", bg: "bg-yellow-600/10", border: "border-yellow-600/50" },
  { id: "prompt", label: "Prompt Eng", icon: <Terminal />, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/50" },
  { id: "html", label: "HTML5", icon: <SiHtml5 />, color: "text-orange-500", bg: "bg-orange-600/10", border: "border-orange-600/50" },
  { id: "css", label: "CSS3", icon: <SiCss />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/50" },
  { id: "javascript", label: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/50" },
  { id: "system_design", label: "System Design", icon: <LucideNetwork />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/50" },
  { id: "terraform", label: "Terraform", icon: <SiTerraform />, color: "text-purple-500", bg: "bg-purple-600/10", border: "border-purple-600/50" },
];

export function CloudSection() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section id="cloud" className="py-32 bg-transparent relative overflow-hidden flex flex-col items-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Skill <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Globe</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hover over the globe to explore the technologies that power my ecosystem.
          </p>
        </motion.div>

        {/* Globe Container */}
        <div className="relative w-full max-w-[600px] md:max-w-[800px] aspect-square mx-auto flex items-center justify-center mt-20">
          
          {/* Core Globe (Center) */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute w-[150px] h-[150px] md:w-[250px] md:h-[250px] border border-blue-500/30 rounded-full flex items-center justify-center z-10"
          >
            <div className="absolute inset-0 border border-emerald-500/20 rounded-full scale-110" />
            <div className="absolute inset-0 border border-purple-500/20 rounded-full scale-125" />
            <div className="absolute inset-0 border border-orange-500/10 rounded-full scale-[1.4]" />
            <div className="absolute inset-0 border border-pink-500/10 rounded-full scale-[1.6]" />
            
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-[#121212] to-black rounded-full border border-[#27272a] shadow-[0_0_50px_rgba(255,255,255,0.05)] flex items-center justify-center z-20">
               <Globe className="w-10 h-10 md:w-16 md:h-16 text-[#a1a1aa] opacity-80" />
            </div>
          </motion.div>

          {/* Orbiting Nodes */}
          {SKILL_NODES.map((node, index) => {
            const initialAngle = (index / SKILL_NODES.length) * 360;
            const radiusDesktop = index % 2 === 0 ? 320 : 220; 
            const radiusMobile = index % 2 === 0 ? 170 : 120;
            const duration = index % 2 === 0 ? 50 : 35; // Different orbital speeds
            const direction = index % 2 === 0 ? 1 : -1; // Opposite directions
            
            const content = (
              <div className={`
                group relative flex items-center justify-center w-12 h-12 md:w-20 md:h-20 rounded-2xl cursor-pointer
                backdrop-blur-xl border ${node.border} ${node.bg} shadow-xl
                hover:scale-125 transition-all duration-300
                ${hoveredNode && hoveredNode !== node.id ? 'opacity-30 scale-90' : 'opacity-100'}
              `}>
                <div className={`text-xl md:text-3xl ${node.color}`}>
                  {node.icon}
                </div>
                
                {/* Tooltip / Label */}
                <div className={`
                  absolute top-full mt-2 md:mt-4 px-3 py-1.5 md:px-4 md:py-2 bg-[#121212] border ${node.border} rounded-lg
                  text-white text-xs md:text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100
                  transition-opacity duration-300 pointer-events-none shadow-2xl z-50
                `}>
                  {node.label}
                </div>
              </div>
            );

            return (
              <div key={node.id} className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                
                {/* Desktop Orbit */}
                <motion.div
                  className="absolute hidden md:flex items-center justify-center"
                  animate={{ rotate: [initialAngle, initialAngle + (360 * direction)] }}
                  transition={{ duration, repeat: Infinity, ease: "linear" }}
                >
                  <div style={{ transform: `translateX(${radiusDesktop}px)` }}>
                    <motion.div
                      animate={{ rotate: [-initialAngle, -(initialAngle + (360 * direction))] }}
                      transition={{ duration, repeat: Infinity, ease: "linear" }}
                      className="pointer-events-auto"
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                    >
                      {content}
                    </motion.div>
                  </div>
                </motion.div>

                {/* Mobile Orbit */}
                <motion.div
                  className="absolute flex md:hidden items-center justify-center"
                  animate={{ rotate: [initialAngle, initialAngle + (360 * direction)] }}
                  transition={{ duration, repeat: Infinity, ease: "linear" }}
                >
                  <div style={{ transform: `translateX(${radiusMobile}px)` }}>
                    <motion.div
                      animate={{ rotate: [-initialAngle, -(initialAngle + (360 * direction))] }}
                      transition={{ duration, repeat: Infinity, ease: "linear" }}
                      className="pointer-events-auto"
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                    >
                      {content}
                    </motion.div>
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
