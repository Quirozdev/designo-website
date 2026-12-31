import HeroSection from "@/features/home/components/hero-section";
import SkillsSection from "@/features/home/components/skills/skills-section";
import ProjectsCategoriesSection from "@/features/project-categories/components/projects-categories-section";
import { projectCategories } from "@/features/project-categories/data/project-categories";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectsCategoriesSection projectCategories={projectCategories} />
      <SkillsSection />
    </>
  );
}
