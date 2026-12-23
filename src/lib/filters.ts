import type { PropertyType } from "@/types/listing";

export const propertyTypes: PropertyType[] = ["Apartment", "House", "Studio"];

export type ListingFilters = {
  query: string;
  city: string;
  type: PropertyType | "";
  maxRent: number | null;
};

type SearchParams = Record<string, string | string[] | undefined>;

function readText(value: string | string[] | undefined): string {
  const text = Array.isArray(value) ? value[0] : value;
  return text?.trim() ?? "";
}

export function parseFilters(params: SearchParams): ListingFilters {
  const type = readText(params.type);
  const maxRent = Number(readText(params.maxRent));

  return {
    query: readText(params.query),
    city: readText(params.city),
    type: propertyTypes.find((option) => option === type) ?? "",
    maxRent: Number.isFinite(maxRent) && maxRent > 0 ? maxRent : null,
  };
}