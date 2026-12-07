"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Christmas 2026 promo. Shows until the end of the offer, then hides itself (even before the next deploy).
// Terms live here and in clients/offer.md: keep them in step.
export const XMAS = {
  freePocBy: "24 December",
  discount: "10%",
  discountBy: "31 December",
  ends: new Date("2027-01-01T00:00:00Z"),
};

function Tree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 52" aria-hidden className={className}>
      <path d="M20 2 l3 5.5 6 .8 -4.4 4 1 6 -5.6-3 -5.6 3 1-6 -4.4-4 6-.8z" fill="#f5b83d" />
      <path d="M20 10 L33 26 H26 L36 38 H27 L38 48 H2 L13 38 H4 L14 26 H7 Z" fill="#1f7a4d" />
      <rect x="17" y="47" width="6" height="5" rx="1" fill="#7a4a24" />
      <circle cx="15" cy="30" r="1.8" fill="#e5484d" />
      <circle cx="25" cy="33" r="1.8" fill="#f5b83d" />
      <circle cx="12" cy="42" r="1.8" fill="#9db8f9" />
      <circle cx="28" cy="43" r="1.8" fill="#e5484d" />
      <circle cx="21" cy="22" r="1.6" fill="#ffffff" />
    </svg>
  );
}

export function ChristmasBanner() {
  const [live, setLive] = useState(true);
  useEffect(() => setLive(Date.now() < XMAS.ends.getTime()), []);
  if (!live) return null;
  return (
    <div className="relative mt-4 overflow-hidden rounded-2xl bg-[#0f3d2e] px-5 py-4 text-white sm:px-6">
      <Snow count={14} />
      <div className="relative flex items-center gap-4">
        <div className="hidden shrink-0 items-end gap-1 sm:flex">
          <Tree className="h-12 w-9" />
          <Tree className="h-8 w-6" />
        </div>
        <div className="min-w-0 flex-1 text-sm leading-relaxed">
          <p className="font-serif text-lg leading-tight">Christmas offer 🎄</p>
          <p className="mt-1 text-white/85">
            Book a call by {XMAS.freePocBy} and I&apos;ll build a <strong className="text-white">free proof of
            concept</strong> on your own menu, price list or documents. Plus{" "}
            <strong className="text-white">{XMAS.discount} off</strong> any build agreed by {XMAS.discountBy}.
          </p>
        </div>
        <Link
          href="/book"
          className="shrink-0 rounded-full bg-[#f5b83d] px-4 py-2 text-sm font-medium text-[#14171f] hover:opacity-90"
        >
          Book a call
        </Link>
        <div className="hidden shrink-0 items-end gap-1 md:flex">
          <Tree className="h-8 w-6" />
          <Tree className="h-12 w-9" />
        </div>
      </div>
    </div>
  );
}

// Gentle falling snow. Fixed positions (no randomness) so server and browser render the same thing.
export function Snow({ count = 24, page = false }: { count?: number; page?: boolean }) {
  const [live, setLive] = useState(true);
  useEffect(() => setLive(Date.now() < XMAS.ends.getTime()), []);
  if (!live) return null;
  return (
    <div
      aria-hidden
      className={`pointer-events-none overflow-hidden ${page ? "fixed inset-0 z-50" : "absolute inset-0"}`}
    >
      {Array.from({ length: count }, (_, i) => {
        const left = (i * 37) % 100;
        const size = 3 + (i % 3) * 1.5;
        const dur = 9 + ((i * 7) % 8);
        const delay = -((i * 13) % dur);
        return (
          <span
            key={i}
            className="snowflake absolute -top-2 rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: page ? "#c9d6f2" : "rgba(255,255,255,.8)",
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
