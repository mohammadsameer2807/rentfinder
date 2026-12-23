import Link from "next/link";
import { ListingGrid } from "@/components/listing-grid";
import { getFeaturedListings } from "@/lib/listings";

export default async function HomePage() {
  const featuredListings = await getFeaturedListings();

  return (
    <>
      <section className="bg-teal-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Find a rental home that fits your life
          </h1>
          <p className="mt-4 max-w-xl text-lg text-teal-50">
            Compare apartments, houses and studios by city, budget and size.
          </p>
          <Link
            href="/listings"
            className="mt-8 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-teal-800 hover:bg-teal-50"
          >
            Browse all homes
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold">Featured homes</h2>
        <ListingGrid listings={featuredListings} />
      </section>
    </>
  );
}