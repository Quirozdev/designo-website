import ArtDirectedImage, {
  ArtDirectedImageProps,
} from "@/shared/components/art-directed-image";
import { cn } from "@/shared/utils/cn";
import Image from "next/image";

interface Props extends ArtDirectedImageProps {
  title: string;
  descriptions: string[];
  imgDirection?: "left" | "right";
}

export default function AboutSection({
  alt,
  mobile,
  tablet,
  desktop,
  title,
  descriptions,
  imgDirection = "left",
}: Props) {
  return (
    <section
      className={cn(
        "bg-light-peach/20 flex flex-col overflow-hidden md:mx-10 md:rounded-2xl xl:items-center",
        imgDirection === "left" && "xl:flex-row",
        imgDirection === "right" && "xl:flex-row-reverse",
      )}
    >
      <ArtDirectedImage
        alt={alt}
        sizes="(min-width: 80rem) 476px, (min-width: 48rem) 100%, 100vw"
        mobile={mobile}
        tablet={tablet}
        desktop={desktop}
        className={cn(
          "min-w-fit md:rounded-t-2xl xl:min-h-160 xl:rounded-none",
          imgDirection === "left" && "xl:rounded-l-2xl",
          imgDirection === "right" && "xl:rounded-r-2xl",
        )}
        pictureClassName="z-10"
      />
      <div className="relative flex flex-col gap-y-6 px-6 py-20 text-center md:px-15 md:py-17 xl:text-left">
        <Image
          src="/images/shared/desktop/bg-pattern-three-circles.svg"
          alt=""
          width={584}
          height={584}
          className="absolute top-20 right-0 md:-top-52 md:right-8 xl:top-0 xl:right-20"
        />
        <h2 className="text-peach z-10 text-[32px] leading-9 font-medium md:text-[40px] md:leading-12">
          {title}
        </h2>
        <div className="z-10 flex flex-col gap-y-4 xl:gap-y-6">
          {descriptions.map((description) => {
            return (
              <p key={description} className="text-dark-grey text-preset-4">
                {description}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
