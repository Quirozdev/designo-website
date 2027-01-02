"use client";

import { MapProps } from "@/shared/components/map/do-not-use-this-map-directly-use-map";
import dynamic from "next/dynamic";

const NotReadyMap = dynamic(
  () => import("@/shared/components/map/do-not-use-this-map-directly-use-map"),
  {
    ssr: false,
  },
);

export default function Map({ ...props }: MapProps) {
  return <NotReadyMap {...props} />;
}
