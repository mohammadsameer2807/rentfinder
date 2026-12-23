import { listings } from "@/data/listings";
import type { Listing } from "@/types/listing";

export async function getListings(): Promise<Listing[]> {
  return listings;
}

export async function getFeaturedListings(): Promise<Listing[]> {
  return listings.filter((listing) => listing.featured);
}