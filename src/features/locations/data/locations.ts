import { Location } from "@/features/locations/types/locations.types";

export const locations: Location[] = [
  {
    iconSrc: "/images/shared/desktop/illustration-canada.svg",
    ubication: {
      country: "Canada",
      lat: 43.714261,
      lng: -79.246675,
      office: "Designo Central Office",
      line1: "3886 Wellington Street",
      line2: "Toronto, Ontario M9C 3J5",
    },
    contact: {
      phone: "+1 253-863-8967",
      email: "contact@designo.co",
    },
  },
  {
    iconSrc: "/images/shared/desktop/illustration-australia.svg",
    ubication: {
      country: "Australia",
      lat: -30.329415,
      lng: 149.788183,
      office: "Designo AU Office",
      line1: "19 Balonne Street",
      line2: "New South Wales 2443",
    },
    contact: {
      phone: "(02) 6720 9092",
      email: "contact@designo.au",
    },
  },
  {
    iconSrc: "/images/shared/desktop/illustration-united-kingdom.svg",
    ubication: {
      country: "United Kingdom",
      lat: 51.730616,
      lng: -3.862066,
      office: "Designo UK Office",
      line1: "13  Colorado Way",
      line2: "Rhyd-y-fro SA8 9GA",
    },
    contact: {
      phone: "078 3115 1400",
      email: "contact@designo.uk",
    },
  },
];
