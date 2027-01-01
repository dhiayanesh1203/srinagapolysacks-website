import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products",
  description:
    "HDPE and PP plastic woven sacks for cement, fertilizer, rice, grain, sugar, and chemical industries.",
};

const sectors = [
  {
    title: "Cement & Building Materials",
    summary:
      "Heavy-duty woven sacks suited for Portland cement, wall putty, and dry-mix construction materials.",
  },
  {
    title: "Fertilizer & Agricultural Supply",
    summary:
      "Durable PP/HDPE woven packaging for granular fertilizers, urea, and agricultural nutrients.",
  },
  {
    title: "Rice, Paddy & Grain",
    summary:
      "Clean, reliable woven sacks for rice mills, grain traders, pulses, and animal feed.",
  },
  {
    title: "Sugar & Dry Commodities",
    summary:
      "Strong, neat-stitched sacks built for bulk sugar, salt, and dry commodity distribution.",
  },
  {
    title: "Chemicals & Industrial Powders",
    summary:
      "Consistent containment for industrial salts, resins, and mineral powders.",
  },
];

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="max-w-[70ch]">
        <h1 className="font-display text-4xl font-bold text-neutral-900">
          HDPE &amp; PP Woven Sacks by Industry
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-700">
          We manufacture plastic woven sacks tailored to the handling and
          storage demands of each industry. Contact us to discuss your
          application and order volume.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {sectors.map((sector) => (
          <div
            key={sector.title}
            className="rounded-[6px] border border-neutral-200 bg-white p-6"
          >
            <h2 className="font-display text-2xl font-semibold text-neutral-900">
              {sector.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {sector.summary}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-[6px] border border-neutral-200 bg-neutral-100 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-neutral-900">
            Discuss your packaging requirements
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Reach out for pricing, minimum order quantities, and dispatch
            schedules.
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-[6px] bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:mt-0"
        >
          Request a quote
        </Link>
      </div>
    </div>
  );
}
