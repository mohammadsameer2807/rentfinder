import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">
        This page doesn&apos;t exist, or the home is no longer listed.
      </p>
      <Link
        href="/listings"
        className="mt-6 inline-block rounded-lg bg-teal-700 px-5 py-3 font-medium text-white hover:bg-teal-800"
      >
        Browse all homes
      </Link>
    </div>
  );
}