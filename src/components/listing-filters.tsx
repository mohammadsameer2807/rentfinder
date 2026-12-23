import Form from "next/form";
import Link from "next/link";
import { propertyTypes, type ListingFilters } from "@/lib/filters";
import { formatRent } from "@/lib/format";

const rentOptions = [20000, 35000, 50000, 75000];
const fieldStyles =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2";

type Props = {
  filters: ListingFilters;
  cities: string[];
};

export function ListingFiltersForm({ filters, cities }: Props) {
  return (
    <Form
      action="/listings"
      className="mt-6 rounded-xl border border-slate-200 bg-white p-5"
    >
      <div
        key={JSON.stringify(filters)}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="text-sm font-medium">
          Search
          <input
            type="search"
            name="query"
            defaultValue={filters.query}
            placeholder="Area or keyword"
            className={fieldStyles}
          />
        </label>

        <label className="text-sm font-medium">
          City
          <select
            name="city"
            defaultValue={filters.city}
            className={fieldStyles}
          >
            <option value="">All cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          Property type
          <select
            name="type"
            defaultValue={filters.type}
            className={fieldStyles}
          >
            <option value="">All types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          Maximum rent
          <select
            name="maxRent"
            defaultValue={filters.maxRent ?? ""}
            className={fieldStyles}
          >
            <option value="">Any rent</option>
            {rentOptions.map((rent) => (
              <option key={rent} value={rent}>
                {formatRent(rent)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-5 py-2 font-medium text-white hover:bg-teal-800"
        >
          Search
        </button>
        <Link
          href="/listings"
          className="font-medium text-slate-700 hover:text-teal-700"
        >
          Clear filters
        </Link>
      </div>
    </Form>
  );
}