import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sri Nagaa Poly Sacks (SNPS), a manufacturer of HDPE and PP plastic woven sacks in Kappalur, Madurai.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="max-w-[70ch]">
        <h1 className="font-display text-4xl font-bold text-neutral-900">
          About Sri Nagaa Poly Sacks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-700">
          Sri Nagaa Poly Sacks (SNPS) is an industrial packaging manufacturer
          based in the Madurai Automobile Co-operative Industrial Estate,
          Kappalur, Madurai. We specialize in HDPE and polypropylene (PP)
          plastic woven sacks built for demanding bulk handling.
        </p>
        <p className="mt-4 text-base leading-relaxed text-neutral-700">
          Led by R.V. Muthukumar, our focus is straightforward: consistent weave
          quality, dependable stitching, and reliable dispatch schedules for
          regional manufacturers, mills, and distributors.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-[6px] border border-neutral-200 bg-white p-6">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Engineered Durability
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Woven HDPE and PP construction designed to withstand stacking,
            loading, and long-haul transport without tearing.
          </p>
        </div>

        <div className="rounded-[6px] border border-neutral-200 bg-white p-6">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Direct Accountability
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Work directly with our Madurai manufacturing unit for quotes,
            production timelines, and repeat bulk orders.
          </p>
        </div>

        <div className="rounded-[6px] border border-neutral-200 bg-white p-6">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Industrial Estate Location
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Located at A 56, Madurai Automobile Co-operative Industrial Estate,
            Kappalur, Madurai – 625 008 for convenient regional logistics.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-[6px] bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
