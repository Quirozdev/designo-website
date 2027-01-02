import LocationsSection from "@/features/locations/components/locations-section";
import { locations } from "@/features/locations/data/locations";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations",
};

export default function Page() {
  return (
    <>
      <LocationsSection locations={locations} />
    </>
  );
}
