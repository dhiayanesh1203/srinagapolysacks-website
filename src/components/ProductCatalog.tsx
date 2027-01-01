"use client";

import Link from "next/link";
import { useState } from "react";
import { bagCatalog, type FinishType } from "@/data/catalog";
import { WovenSackIcon } from "./SectorIcons";

type FilterOption = "All" | FinishType;

const filters: FilterOption[] = ["All", "Laminated", "Unlaminated", "Multicolor"];

export function ProductCatalog() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProducts =
    activeFilter === "All"
      ? bagCatalog
      : bagCatalog.filter((item) => item.finishes.includes(activeFilter));

  return (
    <div>
      {/* Interactive filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter bags by finish">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[44px] rounded-[6px] px-4 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  active
                    ? "bg-brand-600 text-white shadow-xs"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:border-brand-300 hover:bg-brand-100/50"
                }`}
              >
                {filter === "All" ? "All Applications (11)" : `${filter} Finish`}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-neutral-500">
          Showing <span className="font-semibold text-neutral-900">{visibleProducts.length}</span>{" "}
          bag categories
        </p>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <article
            key={product.id}
            className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-600">
                  {product.sector}
                </span>
                <WovenSackIcon className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-brand-600" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-neutral-900">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {product.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-neutral-100 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {product.finishes.map((finish) => (
                  <span
                    key={finish}
                    className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700"
                  >
                    {finish}
                  </span>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-[36px] items-center text-sm font-semibold text-brand-600 underline decoration-brand-300 underline-offset-4 hover:text-accent"
              >
                Enquire for {product.name}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
