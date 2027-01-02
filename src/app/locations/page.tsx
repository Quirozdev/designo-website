import LocationCard from "@/features/locations/components/location-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations",
};

export default function Page() {
  return (
    <>
      <LocationCard />
    </>
  );
}
