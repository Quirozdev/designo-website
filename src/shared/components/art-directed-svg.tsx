import { cn } from "@/shared/utils/cn";
import { HTMLAttributes } from "react";

const TABLET_BREAKPOINT = "(min-width: 48rem)";
const DESKTOP_BREAKPOINT = "(min-width: 80rem)";

export interface ArtDirectedSVGProps extends React.ComponentProps<"img"> {
  alt: string;
  mobile: {
    src: string;
  };
  tablet: {
    src: string;
  };
  desktop: {
    src: string;
  };
  pictureClassName?: HTMLAttributes<HTMLElement>["className"];
}

export default function ArtDirectedSVG({
  alt,
  mobile,
  tablet,
  desktop,
  className,
  pictureClassName,
  ...props
}: ArtDirectedSVGProps) {
  return (
    <picture className={cn("block", pictureClassName)}>
      <source media={DESKTOP_BREAKPOINT} srcSet={desktop.src} />
      <source media={TABLET_BREAKPOINT} srcSet={tablet.src} />
      <img src={mobile.src} alt={alt} className={className} {...props} />
    </picture>
  );
}
