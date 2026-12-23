import { formatRent } from "@/lib/format";
import type { Listing } from "@/types/listing";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="h-full rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm font-medium text-teal-700">{listing.type}</p>
      <h3 className="mt-1 text-lg font-semibold">{listing.title}</h3>
      <p className="mt-1 text-slate-600">
        {listing.area}, {listing.city}
      </p>
      <p className="mt-3 text-sm text-slate-600">
        {listing.bedrooms} bed · {listing.bathrooms} bath · {listing.sizeSqft}{" "}
        sq ft
      </p>
      <p className="mt-4 font-bold text-teal-700">
        {formatRent(listing.rent)} / month
      </p>
    </article>
  );
}