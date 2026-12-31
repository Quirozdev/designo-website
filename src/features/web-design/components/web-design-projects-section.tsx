import { type WebDesignProject as WebDesignProjectType } from "@/features/web-design/types/web-design.types";
import WebDesignProject from "@/features/web-design/components/web-design-project";

interface Props {
  webDesignProjects: WebDesignProjectType[];
}

export default function WebDesignProjectsSection({ webDesignProjects }: Props) {
  return (
    <section className="grid grid-cols-1 gap-y-10 px-6 md:gap-y-8 md:px-10 xl:grid-cols-3 xl:gap-x-8">
      {webDesignProjects.map((webDesignProject) => {
        return (
          <WebDesignProject
            key={webDesignProject.title}
            {...webDesignProject}
          />
        );
      })}
    </section>
  );
}
