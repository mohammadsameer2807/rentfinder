import { formatRent } from "@/lib/format";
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
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold">Featured homes</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.map((listing) => (
            <li
              key={listing.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h3 className="text-lg font-semibold">{listing.title}</h3>
              <p className="mt-1 text-slate-600">
                {listing.area}, {listing.city}
              </p>
              <p className="mt-4 font-bold text-teal-700">
                {formatRent(listing.rent)} / month
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}