"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

// Google Ads conversion tracking. Does nothing until NEXT_PUBLIC_GADS_ID is set in Vercel.
//   NEXT_PUBLIC_GADS_ID    e.g. AW-123456789 (Google Ads > Goals > Conversions > tag setup)
//   NEXT_PUBLIC_GADS_LEAD  optional, e.g. AW-123456789/AbC-dEfGh  "Lead": clicked an email link
//   (Opening /book is counted by Google itself: the "Book appointment" conversion is URL-based, fed by page_view.)
//   NEXT_PUBLIC_GADS_DEMO  optional, same format        "Demo": clicked through to a /play demo
// UK PECR/GDPR: ad cookies stay off (Consent Mode v2 "denied") until the visitor clicks Allow.
const ID = process.env.NEXT_PUBLIC_GADS_ID;
const LEAD = process.env.NEXT_PUBLIC_GADS_LEAD;
const DEMO = process.env.NEXT_PUBLIC_GADS_DEMO;
import { KEY } from "./ads-init";

type Gtag = (...args: unknown[]) => void;
function gtag(...args: unknown[]) {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (g) g(...args);
}
function convert(sendTo?: string) {
  if (sendTo) gtag("event", "conversion", { send_to: sendTo });
}
function setConsent(v: "granted" | "denied") {
  gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v });
}

// The visitor's stored choice: "granted", "denied", "" (not asked yet) or null on the server.
const listeners = new Set<() => void>();
function readChoice() {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "denied";
  }
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function choose(v: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  setConsent(v);
  listeners.forEach((fn) => fn());
}

export function AdsTag() {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, readChoice, () => null);
  const ask = choice === "";

  useEffect(() => {
    if (!ID) return;

    // Count email-link and demo clicks anywhere on the site.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) convert(LEAD);
      else if (href.includes("/play/")) convert(DEMO);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Report every page, including client-side navigations, so Google's URL-based "Book appointment" conversion
  // (page starting with /book) sees visitors who click through to the booking page.
  useEffect(() => {
    if (!ID) return;
    gtag("event", "page_view", { send_to: ID, page_location: location.href, page_title: document.title });
  }, [path]);

  if (!ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />
      {ask && (
        <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 text-sm shadow-lg sm:flex sm:items-center sm:gap-4">
          <p className="flex-1 leading-relaxed text-muted">
            Can I use Google Ads cookies to see which ads bring people here? Nothing else is tracked either way.
          </p>
          <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
            <button onClick={() => choose("denied")} className="rounded-full border border-line px-4 py-2 hover:bg-black/5">
              No thanks
            </button>
            <button onClick={() => choose("granted")} className="rounded-full bg-accent px-4 py-2 font-medium text-white hover:opacity-90">
              Allow
            </button>
          </div>
        </div>
      )}
    </>
  );
}
