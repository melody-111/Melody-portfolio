"use client";

import { motion } from "framer-motion";
import { Server, Database, Globe, Shield, Activity, HardDrive, Box, Cloud, Network } from "lucide-react";

const CLOUD_NODES = [
  { id: "internet", label: "Internet", icon: <Globe />, color: "text-white", border: "border-white/20" },
  { id: "cloudflare", label: "Cloudflare", icon: <Shield />, color: "text-tech-orange", border: "border-tech-orange/50" },
  { id: "alb", label: "Load Balancer", icon: <Network />, color: "text-tech-blue", border: "border-tech-blue/50" },
  { id: "ec2", label: "AWS EC2", icon: <Server />, color: "text-tech-orange", border: "border-tech-orange/50" },
  { id: "docker", label: "Docker", icon: <Box />, color: "text-tech-blue", border: "border-tech-blue/50" },
  { id: "backend", label: "Node API", icon: <Terminal />, color: "text-emerald-green", border: "border-emerald-green/50" },
  { id: "redis", label: "Redis Cache", icon: <Database />, color: "text-red-400", border: "border-red-400/50" },
  { id: "mongo", label: "MongoDB", icon: <Database />, color: "text-emerald-green", border: "border-emerald-green/50" },
  { id: "s3", label: "AWS S3", icon: <HardDrive />, color: "text-tech-orange", border: "border-tech-orange/50" },
  { id: "grafana", label: "Grafana", icon: <Activity />, color: "text-tech-orange", border: "border-tech-orange/50" },
];

function Terminal() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
  );
}

export function CloudSection() {
  return (
    <section id="cloud" className="py-32 bg-[#121212] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tech-blue/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-[#0A0A0A] border border-[#262626] shadow-xl mb-8">
            <Cloud className="w-12 h-12 text-tech-blue" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Production <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-blue to-tech-orange">Architecture</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Designing and deploying scalable, highly available enterprise infrastructure.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto p-8 md:p-16 border border-[#262626] rounded-3xl bg-[#0A0A0A]/50 backdrop-blur-md shadow-2xl">
          {/* Grid Layout for Nodes */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-12 relative z-10">
            {CLOUD_NODES.map((node, index) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
                className="flex flex-col items-center group cursor-default"
              >
                <div className={`w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl border ${node.border} bg-[#121212] shadow-lg mb-4 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 relative`}>
                  {/* Glowing dot for animation */}
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-tech-blue rounded-full shadow-[0_0_10px_#3B82F6]"
                  />
                  <div className={`text-2xl md:text-3xl ${node.color}`}>
                    {node.icon}
                  </div>
                </div>
                <span className="text-sm font-mono text-gray-400 font-medium text-center group-hover:text-white transition-colors">{node.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Animated Connecting Lines (Abstract Background Representation) */}
          <svg className="absolute inset-0 w-full h-full z-0 opacity-20 pointer-events-none" style={{ filter: "drop-shadow(0 0 8px #00F0FF)" }}>
            <motion.path
              d="M 100 100 Q 250 50 400 150 T 700 200"
              fill="transparent"
              stroke="#00F0FF"
              strokeWidth="2"
              strokeDasharray="10 10"
              animate={{ strokeDashoffset: [0, -40] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 200 300 Q 400 250 600 350 T 900 300"
              fill="transparent"
              stroke="#FF9900"
              strokeWidth="2"
              strokeDasharray="10 10"
              animate={{ strokeDashoffset: [0, -40] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
