import Link from "next/link";
import { SnpsLogo } from "./SnpsLogo";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-900 text-neutral-200">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <SnpsLogo className="h-9 w-auto shrink-0" />
            <div>
              <p className="font-display text-xl font-bold text-white">
                Sri Nagaa Poly Sacks
              </p>
              <p className="text-xs text-brand-300">
                Mfrs : HDPE / PP Plastic Woven Sacks
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-300">
            Industrial HDPE and polypropylene woven sacks engineered for cement,
            fertilizer, grain, sugar, and chemical packaging.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold text-white">Pages</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-[36px] items-center text-neutral-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="inline-flex min-h-[36px] items-center text-neutral-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="inline-flex min-h-[36px] items-center text-neutral-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="inline-flex min-h-[36px] items-center text-neutral-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold text-white">Contact</h2>
          <address className="mt-3 space-y-2 text-sm not-italic text-neutral-300">
            <p className="font-medium text-white">R.V. Muthukumar</p>
            <p>
              A 56, Madurai Automobile Co-operative Industrial Estate, Kappalur,
              MADURAI - 625 008.
            </p>
            <p>
              Cell:{" "}
              <a
                href="tel:+918870135514"
                className="text-white underline decoration-brand-300 underline-offset-4 hover:text-brand-100"
              >
                88701 35514
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:nagaapolysacks@yahoo.co.in"
                className="text-white underline decoration-brand-300 underline-offset-4 hover:text-brand-100"
              >
                nagaapolysacks@yahoo.co.in
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-6 py-4 text-xs text-neutral-400 sm:flex-row">
          <span>© {new Date().getFullYear()} Sri Nagaa Poly Sacks (SNPS). All rights reserved.</span>
          <span>Kappalur, Madurai</span>
        </div>
      </div>
    </footer>
  );
}
