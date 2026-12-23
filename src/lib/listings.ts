import { listings } from "@/data/listings";
import type { ListingFilters } from "@/lib/filters";
import type { Listing } from "@/types/listing";

export async function getListings(filters: ListingFilters): Promise<Listing[]> {
  const query = filters.query.toLowerCase();

  return listings.filter((listing) => {
    const searchableText =
      `${listing.title} ${listing.area} ${listing.city}`.toLowerCase();

    return (
      searchableText.includes(query) &&
      (filters.city === "" || listing.city === filters.city) &&
      (filters.type === "" || listing.type === filters.type) &&
      (filters.maxRent === null || listing.rent <= filters.maxRent)
    );
  });
}

export async function getFeaturedListings(): Promise<Listing[]> {
  return listings.filter((listing) => listing.featured);
}

export async function getCities(): Promise<string[]> {
  const cities = listings.map((listing) => listing.city);
  return [...new Set(cities)].sort();
}

export async function getListingBySlug(
  slug: string,
): Promise<Listing | undefined> {
  return listings.find((listing) => listing.slug === slug);
}

export async function getListingSlugs(): Promise<string[]> {
  return listings.map((listing) => listing.slug);
}