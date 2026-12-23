import Image from "next/image";
import Link from "next/link";
import { formatRent } from "@/lib/format";
import type { Listing } from "@/types/listing";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="relative h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[3/2] bg-slate-200">
        <Image
          src={listing.image.src}
          alt={listing.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <p className="text-sm font-medium text-teal-700">{listing.type}</p>
        <h3 className="mt-1 text-lg font-semibold">
          <Link
            href={`/listings/${listing.slug}`}
            className="after:absolute after:inset-0"
          >
            {listing.title}
          </Link>
        </h3>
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
      </div>
    </article>
  );
}