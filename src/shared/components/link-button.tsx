import { cn } from "@/shared/utils/cn";
import Link from "next/link";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"a"> {
  href: string;
  variant?: "dark" | "light";
}

export default function LinkButton({
  children,
  className,
  href,
  variant = "dark",
  ...props
}: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "w-fit cursor-pointer rounded-lg px-6 py-4 text-center text-[15px] leading-[auto] font-medium tracking-[1px] uppercase",
        variant === "dark" &&
          "text-dark-grey hover:bg-light-peach bg-white hover:text-white",
        variant === "light" && "bg-peach hover:bg-light-peach text-white",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
