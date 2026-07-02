import { AboutSection } from "@/components/about-section";
import { GithubSection } from "@/components/github-section";

export const metadata = {
  title: "About | Sudhanshu Sonkar",
  description: "My journey as a DevOps Engineer, Cloud Architect, and AI Entrepreneur.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      <AboutSection />
      <GithubSection />
    </div>
  );
}
