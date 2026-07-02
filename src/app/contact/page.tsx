"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 bg-[#050505] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row gap-12 max-w-6xl">
        
        {/* Left Column: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col justify-center"
        >
          <div className="mb-12">
            <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter text-white mb-6 uppercase">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Connect</span>
            </h1>
            <p className="text-[#a1a1aa] text-lg max-w-md leading-relaxed">
              Whether you have a question, a project in mind, or just want to say hi, I'd love to hear from you. Drop me a message and I'll get back to you as soon as possible.
            </p>
          </div>

          <div className="flex flex-col gap-8 mb-12">
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 rounded-full bg-[#121212] border border-[#27272a] flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                <Mail className="w-6 h-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-mono mb-1">Email</p>
                <a href="mailto:sudhanshusonkarsunsor@gmail.com" className="text-xl font-bold text-white hover:text-blue-400 transition-colors">sudhanshusonkarsunsor@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 rounded-full bg-[#121212] border border-[#27272a] flex items-center justify-center group-hover:border-purple-500/50 transition-colors">
                <MapPin className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-mono mb-1">Location</p>
                <p className="text-xl font-bold text-white">India (Available Worldwide)</p>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com/melody-111" className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-[#27272a] text-white flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-[#27272a] text-white flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <FaTwitter className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2"
        >
          <div className="bg-[#121212]/80 backdrop-blur-xl border border-[#27272a] p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-mono">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-[#0A0A0A] border border-[#27272a] rounded-xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-mono">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-[#0A0A0A] border border-[#27272a] rounded-xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-mono">Message</label>
                <textarea 
                  placeholder="Tell me about your project..." 
                  rows={5}
                  className="w-full bg-[#0A0A0A] border border-[#27272a] rounded-xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              <button className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-gray-200 transition-colors mt-4">
                Send Message
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
