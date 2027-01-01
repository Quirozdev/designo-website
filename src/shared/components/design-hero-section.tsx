import { cn } from "@/shared/utils/cn";
import Image from "next/image";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"img"> {
  title: string;
  description: string;
  patternImgSrc: string;
}

export default function DesignHeroSection({
  title,
  description,
  patternImgSrc,
  className,
  ...props
}: Props) {
  return (
    <section
      className="bg-peach relative flex flex-col overflow-hidden px-6 py-26.25 md:mx-10 md:rounded-2xl md:px-14 md:py-16"
      {...props}
    >
      <Image
        src={patternImgSrc}
        alt=""
        width={876}
        height={584}
        className={cn("absolute min-w-219", className)}
      />
      <div className="z-10 flex flex-col items-center gap-y-6 xl:gap-y-10">
        <div className="flex flex-col gap-y-3.5 text-center xl:max-w-135 xl:gap-y-4">
          <h1 className="md:text-preset-1 text-[32px] leading-9 font-medium text-white md:leading-12">
            {title}
          </h1>
          <p className="text-preset-4 text-white md:mx-auto md:max-w-111.25 xl:mx-0">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
