import LinkButton from "@/shared/components/link-button";
import { cn } from "@/shared/utils/cn";
import Image from "next/image";
import { ComponentProps } from "react";

type Props = ComponentProps<"section">;

export default function LetsTalkSection({ className, ...props }: Props) {
  return (
    <section
      className={cn(
        "bg-peach relative mx-auto flex max-w-6xl flex-col items-center gap-y-8 overflow-hidden rounded-2xl px-6 py-16 md:px-14.5 md:py-14.5 xl:flex-row xl:justify-between xl:px-24 xl:py-18",
        className,
      )}
      {...props}
    >
      <Image
        src="/images/app-design/desktop/bg-pattern-intro-app.svg"
        alt=""
        width={876}
        height={584}
        className="absolute -top-16 -right-16 min-w-max md:-top-20 md:-right-24 xl:-top-32 xl:right-0"
      />
      <div className="z-10 flex flex-col gap-y-1.5 text-center md:gap-y-3 xl:items-start xl:text-left">
        <h3 className="text-[32px] leading-9 font-medium text-white md:mx-auto md:max-w-83.75 md:text-[40px] md:leading-10 xl:m-0">
          Let’s talk about your project
        </h3>
        <p className="text-preset-4 text-white xl:max-w-115">
          Ready to take it to the next level? Contact us today and find out how
          our expertise can help your business grow.
        </p>
      </div>
      <LinkButton href="/contact" className="z-10">
        Get in Touch
      </LinkButton>
    </section>
  );
}
