"use client";

import { useState } from "react";
import { finishSpecs, type FinishType } from "@/data/catalog";

const finishes: FinishType[] = ["Laminated", "Unlaminated", "Multicolor"];

export function BagFinishPreview() {
  const [selected, setSelected] = useState<FinishType>("Laminated");
  const spec = finishSpecs[selected];

  return (
    <div className="grid items-center gap-8 rounded-xl border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] md:grid-cols-12 md:p-10">
      <div className="md:col-span-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="PP woven bag finish types">
          {finishes.map((finish) => {
            const active = selected === finish;
            return (
              <button
                key={finish}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(finish)}
                className={`min-h-[44px] rounded-[6px] px-4 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  active
                    ? "bg-brand-600 text-white shadow-sm"
                    : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-brand-300 hover:bg-brand-100/50"
                }`}
              >
                {finish}
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <span className="inline-block rounded bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-600">
            {spec.badge}
          </span>
          <h3 className="mt-3 font-display text-3xl font-bold text-neutral-900">
            {spec.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            {spec.description}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
            {spec.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive Vector Woven Sack Visualization */}
      <div className="flex flex-col items-center justify-center rounded-lg border border-neutral-200 bg-woven-light bg-neutral-50 p-6 md:col-span-6">
        <svg
          viewBox="0 0 320 340"
          className="h-auto w-full max-w-[280px] transition-all duration-300"
          role="img"
          aria-label={`${spec.title} illustration`}
        >
          <defs>
            <pattern
              id="weavePattern"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 6h12M6 0v12"
                stroke={selected === "Unlaminated" ? "#8FA2CF" : "#CBD5E1"}
                strokeWidth={selected === "Unlaminated" ? "1.3" : "0.7"}
              />
            </pattern>
            <linearGradient id="lamSheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#DCE3F2" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Top gusset / stitched mouth */}
          <path
            d="M72 42 Q160 28 248 42 L256 64 H64 Z"
            fill="#EFEFED"
            stroke="#002470"
            strokeWidth="2.5"
          />
          <path
            d="M70 54 H250"
            stroke="#B55D10"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />

          {/* Sack body */}
          <rect
            x="60"
            y="64"
            width="200"
            height="236"
            rx="10"
            fill="#FFFFFF"
            stroke="#002470"
            strokeWidth="3"
          />
          <rect
            x="62"
            y="66"
            width="196"
            height="232"
            rx="8"
            fill="url(#weavePattern)"
          />

          {/* Finish-specific surface layer */}
          {selected === "Laminated" && (
            <rect
              x="62"
              y="66"
              width="196"
              height="232"
              rx="8"
              fill="url(#lamSheen)"
            />
          )}

          {selected === "Multicolor" && (
            <>
              <rect x="62" y="198" width="196" height="38" fill="#002470" />
              <rect x="62" y="236" width="196" height="14" fill="#B55D10" />
              <rect x="62" y="250" width="196" height="10" fill="#2E7D46" />
            </>
          )}

          {/* Brand oval badge */}
          <ellipse cx="160" cy="144" rx="56" ry="30" fill="#002470" />
          <text
            x="160"
            y="154"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="var(--font-display), sans-serif"
            fontWeight="700"
            fontSize="34"
          >
            SNPS
          </text>

          {/* Label text */}
          <text
            x="160"
            y="222"
            textAnchor="middle"
            fill={selected === "Multicolor" ? "#FFFFFF" : "#171714"}
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="700"
            fontSize="12"
            letterSpacing="1.5"
          >
            {selected.toUpperCase()} PP WOVEN
          </text>

          {/* Bottom stitch */}
          <path
            d="M72 288 H248"
            stroke="#002470"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        </svg>
        <p className="mt-2 text-xs font-medium text-neutral-500">
          Interactive material finish preview — {spec.title}
        </p>
      </div>
    </div>
  );
}
