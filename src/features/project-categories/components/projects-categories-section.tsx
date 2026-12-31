import ProjectCategory from "@/features/project-categories/components/project-category";
import { type ProjectCategory as ProjectCategoryType } from "@/features/project-categories/types/project-categories.types";
import { cn } from "@/shared/utils/cn";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"section"> {
  projectCategories: ProjectCategoryType[];
}

export default function ProjectsCategoriesSection({
  projectCategories,
  className,
  ...props
}: Props) {
  return (
    <section
      className={cn(
        "grid grid-cols-1 gap-y-6 px-6 md:px-10 xl:grid-cols-2 xl:grid-rows-2 xl:gap-x-6 xl:[&>*:first-child]:row-span-full",
        className,
      )}
      {...props}
    >
      {projectCategories.map((projectCategory) => {
        return (
          <ProjectCategory key={projectCategory.href} {...projectCategory} />
        );
      })}
    </section>
  );
}
