import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sri Nagaa Poly Sacks (SNPS) in Kappalur, Madurai. Call 88701 35514 or email nagaapolysacks@yahoo.co.in.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="max-w-[65ch]">
        <h1 className="font-display text-4xl font-bold text-neutral-900">
          Contact Sri Nagaa Poly Sacks
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-700">
          Reach out directly by phone or email for bulk quotes, product
          availability, and dispatch inquiries.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="rounded-[6px] border border-neutral-200 bg-white p-6 md:col-span-5">
          <h2 className="font-display text-2xl font-semibold text-neutral-900">
            Factory &amp; Office
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-medium text-neutral-500">Contact Person</dt>
              <dd className="mt-1 font-semibold text-neutral-900">
                R.V. Muthukumar
              </dd>
            </div>
            <div>
              <dt className="font-medium text-neutral-500">Cell</dt>
              <dd className="mt-1">
                <a
                  href="tel:+918870135514"
                  className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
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
                  className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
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

        <div className="rounded-[6px] border border-neutral-200 bg-white p-6 md:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-neutral-900">
            Send an Inquiry
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Fill in your details below to open a pre-filled email to{" "}
            <span className="font-medium text-neutral-800">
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
                placeholder="e.g. Karthik Mills"
                className="mt-1.5 w-full min-h-[44px] rounded-[6px] border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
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
                className="mt-1.5 w-full min-h-[44px] rounded-[6px] border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              />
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
                placeholder="Tell us the industry (cement, rice, fertilizer, etc.) and estimated quantity."
                className="mt-1.5 w-full rounded-[6px] border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center rounded-[6px] bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Send inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
