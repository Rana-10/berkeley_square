export type PropertyStatus = "Available" | "Available for Sale" | "Available for Rent" | "Under Offer" | "Sold" | "Rented" | "Draft" | "Off-Market Exclusive" | "Recently Completed";
export type PropertyCategory = "Prime Residential" | "Commercial Freehold" | "Mixed-Use Development" | "Super-Prime Mayfair";

export interface AmenityCategory {
  category: string;
  items: string[];
}

export interface NearbyPoint {
  name: string;
  distance: string;
  type: "transport" | "airport" | "shopping" | "landmark";
}

export interface PropertyItem {
  id: string;
  referenceCode: string;
  title: string;
  slug: string;
  price: number;
  priceDisplay: string;
  priceType: "Guide Price" | "Offers in Region of" | "Price on Application" | "Acquisition Value";
  status: PropertyStatus;
  category: PropertyCategory;
  location: string;
  addressLine?: string;
  city: string;
  postcode: string;
  featuredImage: string;
  gallery: string[];
  specs: {
    bedrooms: number;
    bathrooms: number;
    areaSqFt: number;
    tenure: string;
    epcRating?: string;
  };
  highlights: string[];
  description: string;
  extendedOverview?: string | string[];
  amenities?: string[];
  indicativeFinance: {
    maxLtv: string;
    estimatedBridgingRate: string;
    facilityType: string;
  };
  featured?: boolean;
}


export const propertyCategories: PropertyCategory[] = [
  "Super-Prime Mayfair",
  "Prime Residential",
  "Commercial Freehold",
  "Mixed-Use Development"
];

export const propertyStatuses: PropertyStatus[] = [
  "Available",
  "Available for Sale",
  "Available for Rent",
  "Under Offer",
  "Sold",
  "Rented",
  "Off-Market Exclusive",
  "Recently Completed"
];
