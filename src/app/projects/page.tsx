import { ProjectsSection } from "@/components/projects-section";
import { StartupSection } from "@/components/startup-section";
import { AiSection } from "@/components/ai-section";

export const metadata = {
  title: "Projects & Ventures | Sudhanshu Sonkar",
  description: "Explore my AI automation pipelines, cloud architecture, and startup ventures.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      <StartupSection />
      <ProjectsSection />
      <AiSection />
    </div>
  );
}
