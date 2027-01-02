"use client";

import { MapProps } from "@/shared/components/map/do-not-use-this-map-directly-use-map";
import LoadingMap from "@/shared/components/map/loading-map";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const NotReadyMap = dynamic(
  () => import("@/shared/components/map/do-not-use-this-map-directly-use-map"),
  {
    ssr: false,
    loading: () => <LoadingMap />,
  },
);

export default function Map({ ...props }: MapProps) {
  const { bfcacheId } = useRouter();

  return <NotReadyMap key={bfcacheId} {...props} />;
}
