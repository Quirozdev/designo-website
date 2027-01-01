import HeroSection from "@/features/app-design/components/hero-section";
import { appDesignProjects } from "@/features/app-design/data/app-design-projects";
import ProjectsSection from "@/shared/components/projects/projects-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "App Design",
};

export default function Page() {
  return (
    <>
      <HeroSection />
      <ProjectsSection projects={appDesignProjects} />
    </>
  );
}
