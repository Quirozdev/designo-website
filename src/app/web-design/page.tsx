import { webDesignProjects } from "@/features/web-design/data/web-design-projects";
import ProjectsCategoriesSection from "@/features/project-categories/components/projects-categories-section";
import { projectCategories } from "@/features/project-categories/data/project-categories";
import HeroSection from "@/features/web-design/components/hero-section";
import { Metadata } from "next";
import ProjectsSection from "@/shared/components/projects/projects-section";

export const metadata: Metadata = {
  title: "Web Design",
};

export default function Page() {
  return (
    <>
      <HeroSection />
      <ProjectsSection projects={webDesignProjects} />
      <ProjectsCategoriesSection
        projectCategories={projectCategories.filter(
          (projectCategory) => projectCategory.href !== "/web-design",
        )}
        className="xl:grid-rows-1"
      />
    </>
  );
}
