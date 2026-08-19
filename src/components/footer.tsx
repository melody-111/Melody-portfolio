"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-transparent text-[#ffffff] pt-32 pb-12 overflow-hidden border-t border-[#27272a]/30">
      <div className="container mx-auto px-4 md:px-8 flex flex-col">
        
        {/* Massive Text */}
        <div className="mb-24 flex flex-col items-start" data-magnetic>
          <p className="text-[#a1a1aa] uppercase tracking-widest text-sm mb-4 font-medium">Have an idea?</p>
          <a href="mailto:sudhanshusonkarsunsor@gmail.com" className="text-[15vw] leading-[0.8] font-heading font-black tracking-tighter uppercase hover:text-[#a1a1aa] transition-colors">
            LET'S <br /> TALK.
          </a>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-[#27272a] pt-12">
          
          <div className="flex flex-col gap-4">
            <h4 className="text-[#a1a1aa] text-xs uppercase tracking-widest font-mono mb-4">Location</h4>
            <p className="font-medium">India</p>
            <p className="text-sm text-[#71717a]">Available for remote work worldwide.</p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-[#a1a1aa] text-xs uppercase tracking-widest font-mono mb-4">Socials</h4>
            <a href="https://github.com/melody-111" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#a1a1aa] transition-colors group w-fit">
              GitHub <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
            </a>
            <a href="https://www.linkedin.com/in/sudhanshu-sonkar-535a7b3b8" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#a1a1aa] transition-colors group w-fit">
              LinkedIn <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
            </a>
            <a href="https://leetcode.com/u/melodyy_1/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#a1a1aa] transition-colors group w-fit">
              LeetCode <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
            </a>
            <a href="https://www.instagram.com/buildwithmelody/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#a1a1aa] transition-colors group w-fit">
              Instagram <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-[#a1a1aa] text-xs uppercase tracking-widest font-mono mb-4">Email</h4>
            <a href="mailto:sudhanshusonkarsunsor@gmail.com" className="hover:text-[#a1a1aa] transition-colors">
              sudhanshusonkarsunsor@gmail.com
            </a>
          </div>

          <div className="flex flex-col justify-end items-start lg:items-end gap-4 h-full">
            <p className="text-xs text-[#71717a] font-mono">
              © {new Date().getFullYear()} SUDHANSHU SONKAR.<br/> ALL RIGHTS RESERVED.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
