/** Public hotel catalogue only. Supplier rates and internal notes stay outside the site. */
export type HotelListing = {
  slug: string;
  city: "vang-vieng" | "muang-feuang" | "vientiane" | "luang-prabang";
  name: string;
  propertyType: "hotel" | "resort" | "guesthouse" | "other";
  setting: string[];
  verifiedStars?: number;
  mapUrl: string;
  amenities: string[];
  photos: {src:string; alt:string}[];
  reviewSlug?: string;
  checkedOn: string;
  rooms: {
    name: string;
    maxGuests: number;
    breakfast: "included" | "extra" | "ask";
    extraBed: "available" | "unavailable" | "ask";
    photos: {src:string; alt:string}[];
    publicRates: {
      validFrom:string; validUntil:string;
      weekdayTHB?:number; weekendTHB?:number; holidayTHB?:number;
      upgradeFromRoom?:string; upgradeTHB?:number;
    }[];
  }[];
};
export const publishedHotels:HotelListing[]=[];
