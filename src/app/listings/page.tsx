import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingFiltersForm } from "@/components/listing-filters";
import { ListingGrid } from "@/components/listing-grid";
import { parseFilters } from "@/lib/filters";
import { getCities, getListings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Browse rental homes",
  description: "Search sample rental homes by city, property type and budget.",
};

type SearchParamsPromise = PageProps<"/listings">["searchParams"];

export default function ListingsPage({ searchParams }: PageProps<"/listings">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Browse rental homes</h1>
      <Suspense
        fallback={<p className="mt-6 text-slate-600">Loading homes...</p>}
      >
        <ListingResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ListingResults({
  searchParams,
}: {
  searchParams: SearchParamsPromise;
}) {
  const filters = parseFilters(await searchParams);
  const [listings, cities] = await Promise.all([
    getListings(filters),
    getCities(),
  ]);

  return (
    <>
      <ListingFiltersForm filters={filters} cities={cities} />
      <h2 className="mt-8 text-lg font-semibold" aria-live="polite">
        {listings.length} {listings.length === 1 ? "home" : "homes"} found
      </h2>
      {listings.length > 0 ? (
        <ListingGrid listings={listings} />
      ) : (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-600">
          No homes match these filters. Try a higher rent or a different city.
        </p>
      )}
    </>
  );
}