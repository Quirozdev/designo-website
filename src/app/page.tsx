import HeroSection from "@/features/home/components/hero-section";
import SkillsSection from "@/features/home/components/skills/skills-section";
import ProjectsCategoriesSection from "@/shared/components/project-categories/projects-categories-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectsCategoriesSection />
      <SkillsSection />
    </>
  );
}
