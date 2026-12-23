export type PropertyType = "Apartment" | "House" | "Studio";

export type Listing = {
  id: number;
  slug: string;
  title: string;
  city: string;
  area: string;
  type: PropertyType;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqft: number;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  featured: boolean;
};