import { cn } from "@/shared/utils/cn";
import { ComponentProps } from "react";

type Props = ComponentProps<"button">;

export default function Button({ children, className, ...props }: Props) {
  return (
    <button
      className={cn(
        "text-dark-grey hover:bg-light-peach w-fit cursor-pointer rounded-lg bg-white px-6 py-4 text-center text-[15px] leading-[auto] font-medium tracking-[1px] uppercase hover:text-white",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
