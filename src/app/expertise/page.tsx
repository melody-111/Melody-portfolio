"use client";

import { motion } from "framer-motion";
import { Brain, Code, Gamepad2, Headphones, Laptop, Target } from "lucide-react";

export default function ExpertisePage() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 bg-[#050505] relative overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter text-white mb-6 uppercase">
            Deep <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Expertise</span>
          </h1>
          <p className="text-[#a1a1aa] text-xl max-w-2xl mx-auto leading-relaxed">
            A look into my technical proficiencies, problem-solving journey, and what keeps me entertained outside the terminal.
          </p>
        </motion.div>

        {/* LeetCode & Problem Solving */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#121212]/80 backdrop-blur-xl border border-purple-500/20 p-8 md:p-12 rounded-3xl shadow-2xl mb-16 flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative w-48 h-48 group">
              <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-xl group-hover:bg-yellow-500/30 transition-colors" />
              <div className="relative w-full h-full bg-black border border-yellow-500/50 rounded-full flex flex-col items-center justify-center shadow-[0_0_30px_rgba(234,179,8,0.2)]">
                <Code className="w-12 h-12 text-yellow-500 mb-2" />
                <span className="text-white font-bold text-xl">500+</span>
                <span className="text-gray-400 text-xs font-mono uppercase tracking-widest">Problems</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-2/3">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">Algorithmic Problem Solving</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Consistent practice on LeetCode keeps my problem-solving skills sharp. I focus heavily on Data Structures and Algorithms, particularly Dynamic Programming, Graph Theory, and advanced tree traversals, to write highly optimized code.
            </p>
            <div className="flex gap-4">
              <span className="px-4 py-2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-full text-sm font-mono font-medium">Top 5% Rank</span>
              <span className="px-4 py-2 bg-gray-800 text-gray-300 border border-gray-700 rounded-full text-sm font-mono font-medium">Daily Streak</span>
            </div>
          </div>
        </motion.div>

        {/* Interests & Entertainment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#121212]/50 border border-[#27272a] p-8 rounded-3xl hover:border-blue-500/50 transition-colors group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-blue-500/10 text-blue-400 rounded-xl">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Core Interests</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-300">
                <Target className="w-5 h-5 text-blue-400" /> System Architecture & Scalability
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Target className="w-5 h-5 text-blue-400" /> Generative AI & Autonomous Agents
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Target className="w-5 h-5 text-blue-400" /> UI/UX Animations & Interactions
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#121212]/50 border border-[#27272a] p-8 rounded-3xl hover:border-pink-500/50 transition-colors group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-pink-500/10 text-pink-400 rounded-xl">
                <Gamepad2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Entertainment</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              When I'm not writing code, I love to disconnect and recharge through various hobbies.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-black border border-[#27272a] px-4 py-2 rounded-xl">
                <Gamepad2 className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-300 font-medium">Gaming</span>
              </div>
              <div className="flex items-center gap-2 bg-black border border-[#27272a] px-4 py-2 rounded-xl">
                <Headphones className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-300 font-medium">Podcasts</span>
              </div>
              <div className="flex items-center gap-2 bg-black border border-[#27272a] px-4 py-2 rounded-xl">
                <Laptop className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-300 font-medium">Tech Blogs</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
