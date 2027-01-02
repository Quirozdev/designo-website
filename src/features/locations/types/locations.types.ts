export interface Location {
  iconSrc: string;
  ubication: {
    country: string;
    lat: number;
    lng: number;
    office: string;
    line1: string;
    line2: string;
  };
  contact: {
    phone: string;
    email: string;
  };
}
