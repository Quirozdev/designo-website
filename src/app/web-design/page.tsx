import { webDesignProjects } from "@/features/web-design/data/web-design-projects";
import ProjectsCategoriesSection from "@/features/project-categories/components/projects-categories-section";
import { projectCategories } from "@/features/project-categories/data/project-categories";
import { Metadata } from "next";
import ProjectsSection from "@/shared/components/projects/projects-section";
import DesignHeroSection from "@/shared/components/design-hero-section";

export const metadata: Metadata = {
  title: "Web Design",
};

export default function Page() {
  return (
    <>
      <DesignHeroSection
        title="Web Design"
        description="We build websites that serve as powerful marketing tools and bring memorable brand experiences."
        patternImgSrc="/images/web-design/desktop/bg-pattern-intro-web.svg"
        className="top-4 right-0 md:-top-40 md:-right-32 xl:right-0"
      />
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
