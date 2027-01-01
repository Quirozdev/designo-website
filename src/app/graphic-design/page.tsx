import { graphicDesignProjects } from "@/features/graphic-design/data/graphic-design-projects";
import DesignHeroSection from "@/shared/components/design-hero-section";
import ProjectsSection from "@/shared/components/projects/projects-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Graphic Design",
};

export default function Page() {
  return (
    <>
      <DesignHeroSection
        title="Graphic Design"
        description="We deliver eye-catching branding materials that are tailored to meet your business objectives."
        patternImgSrc="/images/graphic-design/desktop/bg-pattern-intro-graphic.svg"
        className="top-0 right-0 md:-top-32 md:-right-56 xl:right-56"
      />
      <ProjectsSection projects={graphicDesignProjects} />
    </>
  );
}
