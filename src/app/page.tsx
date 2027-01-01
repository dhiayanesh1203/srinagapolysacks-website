import Link from "next/link";
import { BagFinishPreview } from "@/components/BagFinishPreview";
import { MotionReveal } from "@/components/MotionReveal";
import { WovenSackIcon } from "@/components/SectorIcons";
import { bagCatalog } from "@/data/catalog";

const metrics = [
  { value: "11+", label: "Industrial & Agro Bag Applications" },
  { value: "3 Finishes", label: "Laminated · Unlaminated · Multicolor" },
  { value: "HDPE / PP", label: "High-Tensile Woven Fabric" },
  { value: "Madurai", label: "Kappalur Industrial Estate" },
];

const processSteps = [
  {
    step: "01",
    title: "Extrusion & Circular Weaving",
    detail:
      "Virgin-grade HDPE and PP tapes woven into dense, uniform tubular fabric engineered for high tensile strength.",
  },
  {
    step: "02",
    title: "Lamination & Multicolor Print",
    detail:
      "Optional moisture-barrier extrusion lamination and vibrant multicolor flexographic printing tailored to your brand.",
  },
  {
    step: "03",
    title: "Precision Stitching & Dispatch",
    detail:
      "Clean fold-and-stitch finishing and dependable bulk dispatch directly from Kappalur Industrial Estate, Madurai.",
  },
];

export default function HomePage() {
  const featuredBags = bagCatalog.slice(0, 6);

  return (
    <>
      {/* Editorial Industrial Hero */}
      <section className="relative overflow-hidden bg-brand-900 bg-woven-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-brand-500/30 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-brand-100">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              Sri Nagaa Poly Sacks · Kappalur, Madurai
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Woven Packaging Built to Carry Industry Forward
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
              Manufacturers of laminated, unlaminated, and multicolor HDPE
              &amp; PP woven sacks for flour mills, rice, millets, cattle feed,
              fertilizers, chemicals, SEM powder, textiles, and rubber.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center rounded-[6px] bg-accent px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request a quote
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-[48px] items-center rounded-[6px] border border-white/30 bg-white/5 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore all 11 bag types
              </Link>
            </div>
          </div>

          {/* Architectural Spec Card */}
          <div className="md:col-span-5">
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    SNPS Production Scope
                  </p>
                  <p className="text-xs text-brand-300">
                    HDPE / PP Plastic Woven Sacks
                  </p>
                </div>
                <span className="rounded bg-accent px-3 py-1 text-xs font-semibold text-white">
                  Direct Factory
                </span>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <dt className="text-neutral-300">Grain &amp; Milling</dt>
                  <dd className="font-semibold text-white">
                    Flour Mill · Rice · Millets · Fried Gram
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <dt className="text-neutral-300">Agro &amp; Chemical</dt>
                  <dd className="font-semibold text-white">
                    Fertilizer · Cattle Feed · Chemical · SEM Powder
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <dt className="text-neutral-300">Industrial</dt>
                  <dd className="font-semibold text-white">
                    Rubber · Rubber Balls · Textile
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <dt className="text-neutral-300">Finishes</dt>
                  <dd className="font-semibold text-brand-100">
                    Laminated · Unlaminated · Multicolor
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-lg bg-brand-700/70 p-4 text-xs leading-relaxed text-neutral-200">
                A 56, Madurai Automobile Co-operative Industrial Estate,
                Kappalur, Madurai – 625 008.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-6 py-9 md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="font-display text-3xl font-bold text-brand-600 sm:text-4xl">
                {m.value}
              </p>
              <p className="mt-1 text-xs font-medium text-neutral-600 sm:text-sm">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Finish Explorer */}
      <section className="bg-woven-light bg-neutral-50 py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <MotionReveal>
            <div className="max-w-[65ch]">
              <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
                Three Woven Finishes Engineered for Every Load
              </h2>
              <p className="mt-3 text-base text-neutral-600">
                Switch between our PP woven laminated, unlaminated, and
                multicolor options to match your moisture protection and brand
                visibility needs.
              </p>
            </div>

            <div className="mt-10">
              <BagFinishPreview />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Featured Applications Grid */}
      <section className="border-t border-neutral-200 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-[65ch]">
                <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
                  Built Across 11 Core Industries
                </h2>
                <p className="mt-3 text-base text-neutral-600">
                  From flour mills and millet packers to rubber, textile, and
                  SEM powder suppliers.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-[6px] border border-brand-600 px-5 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                View full catalog (11)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredBags.map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-600">
                        {item.sector}
                      </span>
                      <WovenSackIcon className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-brand-600" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-neutral-900">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-neutral-200/70 pt-4">
                    {item.finishes.map((f) => (
                      <span
                        key={f}
                        className="rounded border border-neutral-200 bg-white px-2 py-0.5 text-[11px] font-medium text-neutral-700"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3-Step Manufacturing Sequence */}
      <section className="border-t border-neutral-200 bg-neutral-100 py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <MotionReveal>
            <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
              From Granule to Finished Woven Sack
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {processSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl border border-neutral-200 bg-white p-6"
                >
                  <span className="font-display text-3xl font-bold text-accent">
                    {s.step}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-neutral-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Direct Contact Band */}
      <section className="border-t border-neutral-200 bg-brand-600 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to source woven sacks for your plant?
            </h2>
            <p className="mt-2 text-sm text-brand-100 sm:text-base">
              Speak directly with R.V. Muthukumar on{" "}
              <a
                href="tel:+918870135514"
                className="font-semibold text-white underline underline-offset-4"
              >
                88701 35514
              </a>{" "}
              or email{" "}
              <a
                href="mailto:nagaapolysacks@yahoo.co.in"
                className="font-semibold text-white underline underline-offset-4"
              >
                nagaapolysacks@yahoo.co.in
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] shrink-0 items-center rounded-[6px] bg-accent px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request a quote
          </Link>
        </div>
      </section>
    </>
  );
}
