import Image from "next/image";
import Link from "next/link";

interface Props {
  type: "light" | "dark";
}

export default function Logo({ type }: Props) {
  return (
    <Link href="/" aria-label="Go to homepage">
      {type === "light" ? (
        <Image
          src="/images/shared/desktop/logo-light.png"
          alt="Designo logo"
          width={404}
          height={54}
          className="w-51.75"
        />
      ) : (
        <Image
          src="/images/shared/desktop/logo-dark.png"
          alt="Designo logo"
          width={404}
          height={54}
          className="w-51.75"
        />
      )}
    </Link>
  );
}
