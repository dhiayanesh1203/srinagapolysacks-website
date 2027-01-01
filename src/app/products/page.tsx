import type { Metadata } from "next";
import Link from "next/link";
import { BagFinishPreview } from "@/components/BagFinishPreview";
import { ProductCatalog } from "@/components/ProductCatalog";

export const metadata: Metadata = {
  title: "Products & Finishes",
  description:
    "Manufacturers of flour mill, rice, millets, fried gram, cattle feed, fertilizer, chemical, SEM powder, rubber, rubber balls, and textile woven sacks in laminated, unlaminated, and multicolor finishes.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-brand-900 bg-woven-dark py-16 text-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            HDPE &amp; PP Woven Sacks Catalog
          </h1>
          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
            Browse our full range across 11 agricultural, food, and industrial
            packaging applications — available in laminated, unlaminated, and
            multicolor printed woven finishes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <ProductCatalog />
      </section>

      <section className="border-t border-neutral-200 bg-neutral-100 py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-display text-3xl font-bold text-neutral-900">
            Compare Material Finishes
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-neutral-600 sm:text-base">
            Select a finish below to review moisture protection, weave
            breathability, and multicolor print options.
          </p>
          <div className="mt-8">
            <BagFinishPreview />
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-white py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-900 sm:text-3xl">
              Need custom printing or bulk dispatch?
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Reach out to discuss your application, finish, and order volume.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] shrink-0 items-center rounded-[6px] bg-accent px-7 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Request a quote
          </Link>
        </div>
      </section>
    </>
  );
}
