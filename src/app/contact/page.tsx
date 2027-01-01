import type { Metadata } from "next";
import { bagCatalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sri Nagaa Poly Sacks (SNPS) in Kappalur, Madurai. Call 88701 35514 or email nagaapolysacks@yahoo.co.in.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-brand-900 bg-woven-dark py-16 text-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
            Contact Sri Nagaa Poly Sacks
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-neutral-200 sm:text-lg">
            Reach out directly for bulk pricing, laminated or unlaminated weave
            options, multicolor printing, and dispatch schedules.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] md:col-span-5 md:p-8">
            <h2 className="font-display text-2xl font-bold text-neutral-900">
              Factory &amp; Office
            </h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-medium text-neutral-500">Contact Person</dt>
                <dd className="mt-1 text-base font-semibold text-neutral-900">
                  R.V. Muthukumar
                </dd>
              </div>
              <div>
                <dt className="font-medium text-neutral-500">Cell</dt>
                <dd className="mt-1">
                  <a
                    href="tel:+918870135514"
                    className="text-base font-semibold text-brand-600 underline underline-offset-4 hover:text-accent"
                  >
                    88701 35514
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-neutral-500">Email</dt>
                <dd className="mt-1">
                  <a
                    href="mailto:nagaapolysacks@yahoo.co.in"
                    className="text-base font-semibold text-brand-600 underline underline-offset-4 hover:text-accent"
                  >
                    nagaapolysacks@yahoo.co.in
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-neutral-500">Address</dt>
                <dd className="mt-1 leading-relaxed text-neutral-700">
                  A 56, Madurai Automobile Co-operative Industrial Estate,
                  Kappalur, MADURAI - 625 008.
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] md:col-span-7 md:p-8">
            <h2 className="font-display text-2xl font-bold text-neutral-900">
              Request a Quote
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Select your bag application and finish to open a pre-filled
              inquiry email to{" "}
              <span className="font-medium text-neutral-900">
                nagaapolysacks@yahoo.co.in
              </span>
              .
            </p>
            <form
              action="mailto:nagaapolysacks@yahoo.co.in"
              method="post"
              encType="text/plain"
              className="mt-6 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-neutral-800"
                  >
                    Your Name / Company
                  </label>
                  <input
                    id="name"
                    name="Name"
                    type="text"
                    required
                    placeholder="e.g. Karthik Flour Mills"
                    className="mt-1.5 min-h-[44px] w-full rounded-[6px] border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-neutral-800"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="Phone"
                    type="tel"
                    required
                    placeholder="e.g. 98765 43210"
                    className="mt-1.5 min-h-[44px] w-full rounded-[6px] border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="application"
                    className="block text-sm font-medium text-neutral-800"
                  >
                    Bag Application
                  </label>
                  <select
                    id="application"
                    name="Application"
                    className="mt-1.5 min-h-[44px] w-full rounded-[6px] border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    {bagCatalog.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="finish"
                    className="block text-sm font-medium text-neutral-800"
                  >
                    Finish Type
                  </label>
                  <select
                    id="finish"
                    name="Finish"
                    className="mt-1.5 min-h-[44px] w-full rounded-[6px] border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    <option value="PP Woven Laminated">PP Woven Laminated</option>
                    <option value="PP Woven Unlaminated">
                      PP Woven Unlaminated
                    </option>
                    <option value="Multicolor Printed Woven">
                      Multicolor Printed Woven
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-neutral-800"
                >
                  Requirement Details
                </label>
                <textarea
                  id="message"
                  name="Requirement"
                  rows={4}
                  required
                  placeholder="Share estimated bag quantity, printing needs, and delivery location."
                  className="mt-1.5 w-full rounded-[6px] border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center rounded-[6px] bg-accent px-7 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Send quote request
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
