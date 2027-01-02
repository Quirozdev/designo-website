import { cn } from "@/shared/utils/cn";
import Link from "next/link";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"a"> {
  href: string;
}

export default function LinkButton({
  children,
  className,
  href,
  ...props
}: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "text-dark-grey hover:bg-light-peach w-fit cursor-pointer rounded-lg bg-white px-6 py-4 text-center text-[15px] leading-[auto] font-medium tracking-[1px] uppercase hover:text-white",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
