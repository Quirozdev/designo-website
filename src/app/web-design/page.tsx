import WebDesignProjectsSection from "@/features/web-design/components/web-design-projects-section";
import { webDesignProjects } from "@/features/web-design/data/web-design";

export default function Page() {
  return (
    <>
      <WebDesignProjectsSection webDesignProjects={webDesignProjects} />
    </>
  );
}
