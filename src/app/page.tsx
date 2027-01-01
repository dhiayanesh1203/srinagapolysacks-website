import Link from "next/link";

const industries = [
  {
    name: "Cement & Construction",
    description:
      "High-tensile woven sacks built to handle heavy mineral loads, transit abrasion, and moisture-sensitive storage.",
  },
  {
    name: "Fertilizer & Agro-Inputs",
    description:
      "Chemical-resistant PP and HDPE bags designed for granular fertilizers, soil conditioners, and bulk agro-supply.",
  },
  {
    name: "Rice, Grain & Milling",
    description:
      "Clean, breathable woven packaging that protects paddy, milled rice, wheat, and pulses from warehouse to market.",
  },
  {
    name: "Sugar & Food Commodities",
    description:
      "Consistent weave density and clean stitching suited for bulk sugar, salt, and dry food-grade transport.",
  },
  {
    name: "Chemicals & Minerals",
    description:
      "Dependable industrial sacks for resins, soda ash, and powdered minerals requiring reliable containment.",
  },
  {
    name: "Custom Industrial Supply",
    description:
      "Consistent batch-to-batch supply tailored to regional manufacturers and wholesale distributors across Tamil Nadu.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
              HDPE &amp; PP Woven Sacks Built for Industrial Supply
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-neutral-700 sm:text-lg">
              Sri Nagaa Poly Sacks manufactures durable plastic woven sacks in
              Kappalur, Madurai for cement, fertilizer, grain, sugar, and
              chemical producers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center rounded-[6px] bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Request a quote
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center rounded-[6px] border border-brand-600 bg-white px-6 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Explore industries served
              </Link>
            </div>
          </div>

          {/* Industrial Woven Sack Line-Art Illustration */}
          <div className="md:col-span-5">
            <div className="rounded-[6px] border border-neutral-200 bg-neutral-100 p-6">
              <svg
                viewBox="0 0 360 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration of stacked industrial woven sacks"
              >
                {/* Background grid */}
                <path
                  d="M24 240H336M24 40V240"
                  stroke="#C5C5C0"
                  strokeWidth="1.5"
                />
                {/* Bottom sack */}
                <rect
                  x="64"
                  y="168"
                  width="232"
                  height="64"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#002470"
                  strokeWidth="2.5"
                />
                <path
                  d="M84 188H276M84 200H276M84 212H276"
                  stroke="#8FA2CF"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                {/* Middle sack */}
                <rect
                  x="76"
                  y="108"
                  width="208"
                  height="60"
                  rx="6"
                  fill="#DCE3F2"
                  stroke="#002470"
                  strokeWidth="2.5"
                />
                <path
                  d="M96 128H264M96 140H264M96 152H264"
                  stroke="#1B3D8F"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                {/* Top sack */}
                <rect
                  x="92"
                  y="52"
                  width="176"
                  height="56"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#002470"
                  strokeWidth="2.5"
                />
                <rect x="138" y="68" width="84" height="24" rx="4" fill="#002470" />
                <text
                  x="180"
                  y="85"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  SNPS
                </text>
              </svg>
              <p className="mt-3 text-xs text-neutral-500">
                Mfrs : HDPE / PP Plastic Woven Sacks — Kappalur, Madurai
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="max-w-[65ch]">
          <h2 className="font-display text-3xl font-bold text-neutral-900">
            Industries We Serve
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Consistent woven fabric strength and dependable delivery for bulk
            commodities and industrial packaging.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => (
            <div
              key={item.name}
              className="rounded-[6px] border border-neutral-200 bg-white p-6"
            >
              <h3 className="font-display text-xl font-semibold text-neutral-900">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Contact Strip */}
      <section className="border-t border-neutral-200 bg-neutral-100">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-neutral-900">
              Need bulk woven sacks for your plant or warehouse?
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Speak directly with R.V. Muthukumar on{" "}
              <a
                href="tel:+918870135514"
                className="font-semibold text-brand-600 underline underline-offset-4"
              >
                88701 35514
              </a>{" "}
              or email{" "}
              <a
                href="mailto:nagaapolysacks@yahoo.co.in"
                className="font-semibold text-brand-600 underline underline-offset-4"
              >
                nagaapolysacks@yahoo.co.in
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-[6px] bg-brand-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Contact SNPS
          </Link>
        </div>
      </section>
    </>
  );
}
