"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { SplashScreen } from "@/components/splash-screen";
import { HeroSection } from "@/components/hero-section";
import { AchievementsSection } from "@/components/achievements-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { CloudSection } from "@/components/cloud-section";
import { TestimonialSection } from "@/components/testimonial-section";
import { AiSection } from "@/components/ai-section";
import { GithubSection } from "@/components/github-section";

// Client-only dynamic import for WebGL 3D Canvas
const Canvas3D = dynamic(
  () => import("@/components/canvas-3d").then((mod) => mod.Canvas3D),
  { ssr: false }
);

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
        <ExperienceSection />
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
