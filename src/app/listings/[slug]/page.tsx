import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatRent } from "@/lib/format";
import { getListingBySlug, getListingSlugs } from "@/lib/listings";

type Props = PageProps<"/listings/[slug]">;

export async function generateStaticParams() {
  const slugs = await getListingSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);

  if (!listing) {
    return { title: "Home not found" };
  }

  return {
    title: `${listing.title} in ${listing.area}, ${listing.city}`,
    description: listing.description,
    openGraph: { images: [listing.image.src] },
  };
}

export default async function ListingPage({ params }: Props) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);

  if (!listing) {
    notFound();
  }

  const details = [
    { label: "Property type", value: listing.type },
    { label: "Bedrooms", value: listing.bedrooms },
    { label: "Bathrooms", value: listing.bathrooms },
    { label: "Size", value: `${listing.sizeSqft} sq ft` },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/listings"
        className="font-medium text-teal-700 hover:underline"
      >
        ← All homes
      </Link>

      <div className="relative mt-4 aspect-video overflow-hidden rounded-xl bg-slate-200">
        <Image
          src={listing.image.src}
          alt={listing.image.alt}
          fill
          preload
          sizes="(min-width: 896px) 848px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{listing.title}</h1>
          <p className="mt-1 text-lg text-slate-600">
            {listing.area}, {listing.city}
          </p>
        </div>
        <p className="text-2xl font-bold text-teal-700">
          {formatRent(listing.rent)}
          <span className="text-base font-medium"> / month</span>
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-4">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-sm text-slate-600">{detail.label}</dt>
            <dd className="mt-1 font-semibold">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-8 text-xl font-bold">About this home</h2>
      <p className="mt-2 leading-7 text-slate-700">{listing.description}</p>
    </article>
  );
}