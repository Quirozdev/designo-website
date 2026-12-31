import { type ProjectCategory } from "@/features/project-categories/types/project-categories.types";
import ArtDirectedImage from "@/shared/components/art-directed-image";
import Image from "next/image";
import Link from "next/link";

type Props = ProjectCategory;

export default function ProjectCategory({
  title,
  href,
  alt,
  mobile,
  tablet,
  desktop,
}: Props) {
  return (
    <Link href={href} className="group">
      <span className="relative inline-block h-full w-full">
        <span className="group-hover:bg-peach absolute top-0 left-0 h-full w-full rounded-2xl bg-[#000000] opacity-50 group-hover:opacity-80"></span>
        <ArtDirectedImage
          alt={alt}
          sizes="(min-width: 80rem) 541px, (min-width: 48rem) 689px, 327px"
          mobile={mobile}
          tablet={tablet}
          desktop={desktop}
          pictureClassName="h-full"
          className="rounded-2xl"
        />
        <span className="absolute top-1/2 left-1/2 z-10 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-y-3 md:gap-y-6">
          <span className="spacing text-center text-[28px] leading-9 font-medium tracking-[1.4px] text-white uppercase md:text-[40px] md:leading-12 md:tracking-[2px] xl:text-[48px]">
            {title}
          </span>
          <span className="flex items-center justify-center gap-x-4">
            <span className="text-[15px] leading-[auto] font-medium tracking-[5px] text-white uppercase">
              View Projects
            </span>
            <Image
              src="/images/shared/desktop/icon-right-arrow.svg"
              alt=""
              width={7}
              height={10}
            />
          </span>
        </span>
      </span>
    </Link>
  );
}
