import { appDesignProjects } from "@/features/app-design/data/app-design-projects";
import ProjectsCategoriesSection from "@/features/project-categories/components/projects-categories-section";
import { projectCategories } from "@/features/project-categories/data/project-categories";
import DesignHeroSection from "@/shared/components/design-hero-section";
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
      <DesignHeroSection
        title="App Design"
        description="Our mobile designs bring intuitive digital solutions to your customers right at their fingertips."
        patternImgSrc="/images/app-design/desktop/bg-pattern-intro-app.svg"
        className="top-12 right-0 md:-top-40 md:-right-32 xl:right-56"
      />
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
