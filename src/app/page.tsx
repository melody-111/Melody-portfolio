"use client";

import { useState } from "react";
import { SplashScreen } from "@/components/splash-screen";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { CloudSection } from "@/components/cloud-section";
import { ProjectsSection } from "@/components/projects-section";
import { VideoSection } from "@/components/video-section";
import { TestimonialSection } from "@/components/testimonial-section";
import { AiSection } from "@/components/ai-section";
import { StartupSection } from "@/components/startup-section";
import { GithubSection } from "@/components/github-section";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0A]">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      <HeroSection />
      <AboutSection />
      <VideoSection />
      <ProjectsSection />
      <TestimonialSection />
      <SkillsSection />
      <CloudSection />
      <AiSection />
      <StartupSection />
      <GithubSection />
    </div>
  );
}
