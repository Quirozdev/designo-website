import Map from "@/shared/components/map/map";
import Image from "next/image";

export default function LocationCard() {
  return (
    <div className="flex flex-col overflow-hidden md:gap-y-8 md:px-10 xl:flex-row-reverse xl:gap-x-8">
      <Map lat={51.505} lng={-0.09} label="Canada" />
      <div className="bg-light-peach/15 flex w-full flex-col items-center gap-y-6 px-6 py-20 md:items-start md:rounded-2xl md:px-19 md:py-22">
        <h2 className="text-peach text-center text-[32px] leading-9 font-medium md:text-left md:text-[40px] md:leading-12">
          Canada
        </h2>
        <div className="relative flex w-full flex-col gap-y-6 md:flex-row">
          <Image
            src="/images/shared/desktop/bg-pattern-three-circles.svg"
            alt=""
            width={584}
            height={584}
            className="absolute -top-20 -right-20 md:-top-92 md:left-0 xl:-top-32 xl:right-20"
          />
          <p className="text-preset-4 text-dark-grey flex flex-col text-center md:flex-1 md:text-left">
            <span className="font-bold">Designo Central Office</span>
            <span>3886 Wellington Street</span>
            <span>Toronto, Ontario M9C 3J5</span>
          </p>
          <p className="text-preset-4 text-dark-grey flex flex-col text-center md:flex-1 md:text-left">
            <span className="font-bold">Contact</span>
            <span>P : +1 253-863-8967</span>
            <span>M : contact@designo.co</span>
          </p>
        </div>
      </div>
    </div>
  );
}
