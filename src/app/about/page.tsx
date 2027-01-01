import type { Metadata } from "next";
import Link from "next/link";
import { FactoryIcon, LayersIcon, ShieldWeaveIcon } from "@/components/SectorIcons";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sri Nagaa Poly Sacks (SNPS), a manufacturer of HDPE and PP plastic woven sacks in Kappalur, Madurai.",
};

const values = [
  {
    icon: ShieldWeaveIcon,
    title: "Consistent Tensile Strength",
    body: "Woven HDPE and polypropylene fabric engineered to resist tearing under heavy stacking, loading, and regional road transit.",
  },
  {
    icon: LayersIcon,
    title: "Laminated, Unlaminated & Multicolor",
    body: "Flexible finishing across moisture-shielded laminated sacks, breathable unlaminated weaves, and multicolor printed branding.",
  },
  {
    icon: FactoryIcon,
    title: "Kappalur Industrial Estate",
    body: "Operating from A 56, Madurai Automobile Co-operative Industrial Estate, Kappalur — built for dependable regional logistics.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-brand-900 bg-woven-dark py-16 text-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            About Sri Nagaa Poly Sacks
          </h1>
          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
            An industrial packaging manufacturer in Kappalur, Madurai dedicated
            to dependable HDPE and PP plastic woven sacks.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-3xl font-bold text-neutral-900">
              Built on Direct Accountability
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              Sri Nagaa Poly Sacks (SNPS) supplies woven packaging across South
              India from our manufacturing unit in the Madurai Automobile
              Co-operative Industrial Estate, Kappalur.
            </p>
            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              Led by R.V. Muthukumar, we work directly with flour mills, rice
              and millet processors, cattle feed plants, fertilizer producers,
              chemical units, rubber manufacturers, and textile mills to deliver
              consistent weave quality and on-time bulk dispatch.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-100 p-6 md:col-span-5">
            <h3 className="font-display text-xl font-bold text-neutral-900">
              Unit Details
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-neutral-500">Leadership</dt>
                <dd className="font-semibold text-neutral-900">
                  R.V. Muthukumar
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Location</dt>
                <dd className="text-neutral-700">
                  A 56, Madurai Automobile Co-operative Industrial Estate,
                  Kappalur, MADURAI - 625 008.
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Specialty</dt>
                <dd className="text-neutral-700">
                  HDPE / PP Plastic Woven Sacks (Laminated, Unlaminated &amp;
                  Multicolor)
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-neutral-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {v.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center rounded-[6px] bg-accent px-7 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Get in touch with SNPS
          </Link>
        </div>
      </section>
    </>
  );
}
