import LocationCard from "@/features/locations/components/location-card";
import { Location } from "@/features/locations/types/locations.types";

interface Props {
  locations: Location[];
}

export default function LocationsSection({ locations }: Props) {
  return (
    <section className="flex flex-col gap-y-10 md:gap-y-40 md:px-10 xl:gap-y-8">
      {locations.map((location, i) => {
        return (
          <LocationCard
            key={location.ubication.country}
            id={location.ubication.country}
            {...location}
            mapDirection={i % 2 === 0 ? "right" : "left"}
          />
        );
      })}
    </section>
  );
}
