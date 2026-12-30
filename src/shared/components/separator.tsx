import { cn } from "@/shared/utils/cn";
import { ComponentProps } from "react";

type Props = ComponentProps<"div">;

export default function Separator({ className, ...props }: Props) {
  return (
    <div
      className={cn("h-px w-full bg-white opacity-10", className)}
      {...props}
    ></div>
  );
}
