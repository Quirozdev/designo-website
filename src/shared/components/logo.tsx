import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Go to homepage">
      <Image
        src="/images/shared/desktop/logo-dark.png"
        alt="Designo logo"
        width={404}
        height={54}
        className="w-51.75"
      />
    </Link>
  );
}
