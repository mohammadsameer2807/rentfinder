import { ListingCard } from "@/components/listing-card";
import type { Listing } from "@/types/listing";

export function ListingGrid({ listings }: { listings: Listing[] }) {
  return (
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}