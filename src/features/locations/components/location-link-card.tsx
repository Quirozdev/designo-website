import { Location } from "@/features/locations/types/locations.types";
import LinkButton from "@/shared/components/link-button";
import Image from "next/image";

type Props = Location;

export default function LocationLinkCard({ iconSrc, ubication }: Props) {
  return (
    <div className="flex flex-col items-center gap-y-12 xl:flex-1">
      <Image src={iconSrc} alt="" width={202} height={202} />
      <div className="flex flex-col items-center gap-y-8">
        <h3 className="text-preset-3 text-dark-grey text-center uppercase">
          {ubication.country}
        </h3>
        <LinkButton href={`/locations#${ubication.country}`} variant="light">
          See Location
        </LinkButton>
      </div>
    </div>
  );
}
