"use client";

import { motion } from "framer-motion";
import { Server, Database, Globe, Shield, Activity, HardDrive, Box, Cloud, Network } from "lucide-react";
import { useState } from "react";

const CLOUD_NODES = [
  { id: "aws", label: "AWS", icon: <Cloud />, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/50" },
  { id: "docker", label: "Docker", icon: <Box />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/50" },
  { id: "kubernetes", label: "Kubernetes", icon: <Network />, color: "text-blue-500", bg: "bg-blue-600/10", border: "border-blue-600/50" },
  { id: "terraform", label: "Terraform", icon: <Database />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/50" },
  { id: "grafana", label: "Grafana", icon: <Activity />, color: "text-orange-500", bg: "bg-orange-600/10", border: "border-orange-600/50" },
  { id: "cicd", label: "CI/CD", icon: <Server />, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/50" },
  { id: "automation", label: "AI Automation", icon: <Shield />, color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/50" },
];

export function CloudSection() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section id="cloud" className="py-32 bg-[#050505] relative overflow-hidden flex flex-col items-center">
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
            DevOps <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Cloud</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hover over the globe to explore the infrastructure and tools that power the systems.
          </p>
        </motion.div>

        {/* Globe Container */}
        <div className="relative w-full max-w-[600px] aspect-square mx-auto flex items-center justify-center">
          
          {/* Core Globe (Center) */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute w-[200px] h-[200px] md:w-[300px] md:h-[300px] border border-blue-500/30 rounded-full flex items-center justify-center"
          >
            <div className="absolute inset-0 border border-emerald-500/20 rounded-full scale-110" />
            <div className="absolute inset-0 border border-purple-500/20 rounded-full scale-125" />
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-900 to-black rounded-full border border-blue-500/50 shadow-[0_0_50px_rgba(59,130,246,0.3)] flex items-center justify-center z-20">
               <Globe className="w-10 h-10 md:w-16 md:h-16 text-blue-400 opacity-80" />
            </div>
          </motion.div>

          {/* Orbiting Nodes */}
          {CLOUD_NODES.map((node, index) => {
            const angle = (index / CLOUD_NODES.length) * 360;
            const radiusDesktop = 250;
            const radiusMobile = 160;
            
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="absolute z-30"
                style={{
                  transform: `rotate(${angle}deg) translate(var(--radius)) rotate(-${angle}deg)`,
                }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* CSS Variables for Responsive Radius */}
                <style jsx>{`
                  div { --radius: ${radiusMobile}px; }
                  @media (min-width: 768px) { div { --radius: ${radiusDesktop}px; } }
                `}</style>

                <div className={`
                  group relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl cursor-pointer
                  backdrop-blur-xl border ${node.border} ${node.bg} shadow-xl
                  hover:scale-125 hover:z-50 transition-all duration-300
                  ${hoveredNode && hoveredNode !== node.id ? 'opacity-30 scale-90' : 'opacity-100'}
                `}>
                  <div className={`text-2xl md:text-3xl ${node.color}`}>
                    {node.icon}
                  </div>
                  
                  {/* Tooltip / Label */}
                  <div className={`
                    absolute top-full mt-4 px-4 py-2 bg-black/90 border ${node.border} rounded-lg
                    text-white text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100
                    transition-opacity duration-300 pointer-events-none shadow-2xl
                  `}>
                    {node.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
