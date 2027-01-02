import LocationLinkCard from "@/features/locations/components/location-link-card";
import { Location } from "@/features/locations/types/locations.types";

interface Props {
  locations: Location[];
}

export default function LocationsSection({ locations }: Props) {
  return (
    <section className="flex flex-col gap-y-12 px-3 md:gap-y-20 xl:flex-row xl:gap-x-7.5">
      {locations.map((location) => {
        return (
          <LocationLinkCard
            key={location.country}
            iconSrc={location.iconSrc}
            country={location.country}
          />
        );
      })}
    </section>
  );
}
