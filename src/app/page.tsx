"use client";

import { useState } from "react";
import { SplashScreen } from "@/components/splash-screen";
import { HeroSection } from "@/components/hero-section";
import { AchievementsSection } from "@/components/achievements-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";

import { ProjectsSection } from "@/components/projects-section";
import { CloudSection } from "@/components/cloud-section";

import { TestimonialSection } from "@/components/testimonial-section";
import { AiSection } from "@/components/ai-section";

import { GithubSection } from "@/components/github-section";
import { Canvas3D } from "@/components/canvas-3d";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-transparent relative">
      <Canvas3D />
      <div className="relative z-10 w-full">
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

        <HeroSection />
        <AchievementsSection />
        <AboutSection />
        <ProjectsSection />
        <TestimonialSection />
        <SkillsSection />
        <CloudSection />
        <AiSection />

        <GithubSection />
      </div>
    </div>
  );
}
