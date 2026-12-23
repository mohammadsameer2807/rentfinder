import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-bold text-teal-700">
          RentFinder
        </Link>
        <nav aria-label="Main">
          <Link
            href="/#featured"
            className="font-medium text-slate-700 hover:text-teal-700"
          >
            Featured homes
          </Link>
        </nav>
      </div>
    </header>
  );
}