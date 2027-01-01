import ProjectCard from "@/shared/components/projects/project-card";
import { type Project } from "@/shared/types/project.types";

interface Props {
  projects: Project[];
}

export default function ProjectsSection({ projects }: Props) {
  return (
    <section className="grid grid-cols-1 gap-y-10 px-6 md:gap-y-8 md:px-10 xl:grid-cols-3 xl:gap-x-8">
      {projects.map((project) => {
        return <ProjectCard key={project.title} {...project} />;
      })}
    </section>
  );
}
