import { type WebDesignProject } from "@/features/web-design/types/web-design.types";
import Image from "next/image";

type Props = WebDesignProject;

export default function WebDesignProject({ img, title, description }: Props) {
  return (
    <article className="bg-light-peach/20 hover:bg-peach group flex cursor-pointer flex-col gap-x-8 gap-y-8 rounded-2xl md:max-h-77.5 md:flex-row xl:max-h-none xl:flex-col">
      <Image
        src={img.src}
        alt={img.src}
        width={img.width}
        height={img.height}
        className="rounded-t-2xl object-cover md:flex-1 md:rounded-l-2xl md:rounded-r-none xl:rounded-t-2xl xl:rounded-b-none"
      />
      <div className="flex flex-col gap-y-4 p-8 pt-0 text-center md:flex-1 md:self-center md:p-0 md:pr-10 md:pl-0 xl:p-8 xl:pt-0">
        <h3 className="text-preset-3 text-peach uppercase group-hover:text-white">
          {title}
        </h3>
        <p className="text-preset-4 text-dark-grey group-hover:text-white">
          {description}
        </p>
      </div>
    </article>
  );
}
