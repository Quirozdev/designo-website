import WebDesignProjectsSection from "@/features/web-design/components/web-design-projects-section";
import { webDesignProjects } from "@/features/web-design/data/web-design";
import ProjectsCategoriesSection from "@/features/project-categories/components/projects-categories-section";
import { projectCategories } from "@/features/project-categories/data/project-categories";
import HeroSection from "@/features/web-design/components/hero-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Design",
};

export default function Page() {
  return (
    <>
      <HeroSection />
      <WebDesignProjectsSection webDesignProjects={webDesignProjects} />
      <ProjectsCategoriesSection
        projectCategories={projectCategories.filter(
          (projectCategory) => projectCategory.href !== "/web-design",
        )}
        className="xl:grid-rows-1"
      />
    </>
  );
}
