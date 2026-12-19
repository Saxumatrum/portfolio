"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { sendEnquiry, type EnquiryState } from "./enquiry-action";
import { profile } from "./content";

/** Short "show me it on my business" form. Sends an email to Adjetei; no call needed. */
export function EnquiryForm({ page, hint, button }: { page: string; hint: string; button?: string }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { ok: false });
  const [t] = useState(() => String(Date.now()));

  // Tell Google Ads (if the visitor allowed it) and the page-view feed that a form was sent.
  // The Ads conversion is URL-based: a page_view whose address contains /enquiry-sent.
  useEffect(() => {
    if (!state.ok) return;
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    const id = process.env.NEXT_PUBLIC_GADS_ID;
    if (g && id) g("event", "page_view", { send_to: id, page_location: `${location.origin}/enquiry-sent${page}` });
  }, [state.ok, page]);

  if (state.ok)
    return (
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-8" role="status">
        <p className="font-serif text-2xl">Thanks, that&apos;s with me.</p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          I&apos;ll reply within one working day, usually with a couple of questions so I can set the demo up on your
          own information.
        </p>
      </div>
    );

  const field =
    "mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] outline-none focus:border-accent";
  return (
    <form action={action} className="rounded-2xl border border-line bg-card p-6 sm:p-8">
      <input type="hidden" name="page" value={page} />
      <input type="hidden" name="t" value={t} />
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-medium">
          Business or project name
          <input name="business" required maxLength={150} autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium">
        Email or phone
        <input name="contact" required maxLength={150} autoComplete="email" className={field} />
      </label>
      <label className="mt-4 block text-sm font-medium">
        What takes up your time? <span className="font-normal text-muted">(optional)</span>
        <textarea name="need" rows={3} maxLength={1500} placeholder={hint} className={field} />
      </label>
      {state.error && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {state.error}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Sending…" : (button ?? "Show me it on my business")}
        </button>
        {profile.booking && (
          <Link href="/book" className="text-sm text-muted hover:text-foreground">
            Rather talk? Book a free call
          </Link>
        )}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        No call needed. I&apos;ll reply by email or phone within one working day. Your details are only used to reply
        to you.
      </p>
    </form>
  );
}
