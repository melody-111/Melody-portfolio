import { SkillsSection } from "@/components/skills-section";
import { CloudSection } from "@/components/cloud-section";

export const metadata = {
  title: "Expertise | Sudhanshu Sonkar",
  description: "DevOps, Cloud Infrastructure, and AI Engineering skills.",
};

export default function ExpertisePage() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      <SkillsSection />
      <CloudSection />
    </div>
  );
}
