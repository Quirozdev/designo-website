import { Location } from "@/features/locations/types/locations.types";
import Map from "@/shared/components/map/map";
import { cn } from "@/shared/utils/cn";
import Image from "next/image";

interface Props extends Location {
  id: string;
  mapDirection?: "left" | "right";
}

export default function LocationCard({
  id,
  ubication,
  contact,
  mapDirection = "right",
}: Props) {
  return (
    <div
      id={id}
      className={cn(
        "flex flex-col overflow-hidden md:gap-y-8 md:px-10 xl:gap-x-8",
        mapDirection === "left" && "xl:flex-row",
        mapDirection === "right" && "xl:flex-row-reverse",
      )}
    >
      <Map lat={ubication.lat} lng={ubication.lng} label="Canada" />
      <div className="bg-light-peach/15 flex w-full flex-col items-center gap-y-6 px-6 py-20 md:items-start md:rounded-2xl md:px-19 md:py-22">
        <h2 className="text-peach text-center text-[32px] leading-9 font-medium md:text-left md:text-[40px] md:leading-12">
          {ubication.country}
        </h2>
        <div className="relative flex w-full flex-col gap-y-6 md:flex-row">
          <Image
            src="/images/shared/desktop/bg-pattern-three-circles.svg"
            alt=""
            width={584}
            height={584}
            className="absolute -top-20 -right-20 md:-top-92 md:right-0 xl:-top-80 xl:right-20"
          />
          <p className="text-preset-4 text-dark-grey flex flex-col text-center md:flex-1 md:text-left">
            <span className="font-bold">{ubication.office}</span>
            <span>{ubication.line1}</span>
            <span>{ubication.line2}</span>
          </p>
          <p className="text-preset-4 text-dark-grey flex flex-col text-center md:flex-1 md:text-left">
            <span className="font-bold">Contact</span>
            <span>P : {contact.phone}</span>
            <span>M : {contact.email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
