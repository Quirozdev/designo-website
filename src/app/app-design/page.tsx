import HeroSection from "@/features/app-design/components/hero-section";
import { appDesignProjects } from "@/features/app-design/data/app-design-projects";
import ProjectsCategoriesSection from "@/features/project-categories/components/projects-categories-section";
import { projectCategories } from "@/features/project-categories/data/project-categories";
import ProjectsSection from "@/shared/components/projects/projects-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "App Design",
};

export default function Page() {
  const projectCategoriesWithSmallWebDesignOne = projectCategories.map(
    (projectCategory) => {
      if (projectCategory.href === "/web-design") {
        return {
          ...projectCategory,
          desktop: {
            src: "/images/home/desktop/image-web-design-small.jpg",
            width: 541,
            height: 308,
          },
        };
      }
      return projectCategory;
    },
  );

  return (
    <>
      <HeroSection />
      <ProjectsSection projects={appDesignProjects} />
      <ProjectsCategoriesSection
        projectCategories={projectCategoriesWithSmallWebDesignOne.filter(
          (projectCategory) => projectCategory.href !== "/app-design",
        )}
        className="xl:grid-rows-1"
      />
    </>
  );
}
