import { cn } from "@/shared/utils/cn";
import Link from "next/link";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"span"> {
  href: string;
  label: string;
}

export default function UnderlinedLink({
  href,
  label,
  className,
  ...props
}: Props) {
  return (
    <Link href={href} className="w-fit">
      <span
        className={cn(
          "text-preset-4 text-2xl text-white uppercase hover:underline",
          className,
        )}
        {...props}
      >
        {label}
      </span>
    </Link>
  );
}
