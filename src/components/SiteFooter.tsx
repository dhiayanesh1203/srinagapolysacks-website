import Link from "next/link";
import { SnpsLogo } from "./SnpsLogo";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-900 text-neutral-200">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <SnpsLogo className="h-10 w-auto shrink-0" />
            <div>
              <p className="font-display text-2xl font-bold text-white">
                Sri Nagaa Poly Sacks
              </p>
              <p className="text-xs text-brand-300">
                Mfrs : HDPE / PP Plastic Woven Sacks
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">
            Laminated, unlaminated, and multicolor PP/HDPE woven sacks engineered
            for flour mills, rubber, fertilizer, textile, chemical, and grain
            industries.
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-lg font-semibold text-white">
            Navigation
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "Products & Finishes" },
              { href: "/about", label: "About SNPS" },
              { href: "/contact", label: "Contact & Quotes" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-lg font-semibold text-white">
            Madurai Unit
          </h2>
          <address className="mt-3 space-y-2 text-sm not-italic text-neutral-300">
            <p className="font-semibold text-white">R.V. Muthukumar</p>
            <p className="leading-relaxed">
              A 56, Madurai Automobile Co-operative Industrial Estate, Kappalur,
              MADURAI - 625 008.
            </p>
            <p>
              Cell:{" "}
              <a
                href="tel:+918870135514"
                className="font-medium text-white underline decoration-brand-300 underline-offset-4 hover:text-brand-100"
              >
                88701 35514
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:nagaapolysacks@yahoo.co.in"
                className="font-medium text-white underline decoration-brand-300 underline-offset-4 hover:text-brand-100"
              >
                nagaapolysacks@yahoo.co.in
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-6 py-5 text-xs text-neutral-400 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Sri Nagaa Poly Sacks (SNPS). All rights
            reserved.
          </span>
          <span>Kappalur Industrial Estate, Madurai</span>
        </div>
      </div>
    </footer>
  );
}
