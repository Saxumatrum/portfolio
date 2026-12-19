import Link from "next/link";
import { EnquiryForm } from "./enquiry";
import { Arrow, ContactCta, PrivacyNote, ProcessSection, SectionTitle } from "./ui";
import type { ReactNode } from "react";

const SITE = "https://www.adjetei.com";

/** Everything a search landing page says. Keep every line backed by a real demo or offer.md. */
export type Landing = {
  path: string;
  crumb: string;
  service: string; // schema.org Service name
  description: string; // meta description, also used in structured data
  h1: string;
  intro: string;
  mailSubject: string;
  askLabel: string;
  /** Short honest promises under the hero buttons. Only things offer.md backs. */
  trust?: string[];
  /** A short exchange in the live demo, shown beside the headline. Must match the demo's real data. */
  sample?: ChatSample;
  /** "The options you have now": what the visitor does today and why each falls short. */
  options?: { title: string; points: string[] }[];
  problemsTitle?: string;
  problems: [string, string][];
  doesTitle: string;
  does: string[];
  demo: { href: string; label: string; text: string };
  faqs: [string, string][];
  /** Placeholder for the form's "what takes up your time?" box. */
  formHint?: string;
  /** Main hero button; defaults to the live demo. */
  primary?: { href: string; label: string };
  /** Shown beside the headline when there is no chat sample. */
  visual?: ReactNode;
  /** Line under "There's a fourth option." */
  fourth?: string;
  /** Replaces the AI build steps. */
  steps?: { step: string; text: string }[];
  /** Replaces the AI data/privacy section. */
  ownership?: { title: string; text: string }[];
  /** Replaces the "Who builds it" paragraph's middle sentence. */
  builds?: string;
  /** Enquiry section wording; defaults suit small businesses. */
  form?: { title: string; text: string; button: string };
  /** Extra evidence shown before "See it working" (case studies, demo grid). */
  proof?: ReactNode;
};

export function LandingPage({ l }: { l: Landing }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: l.service,
        provider: { "@id": `${SITE}/#person` },
        areaServed: ["United Kingdom", "Worldwide"],
        url: SITE + l.path,
        description: l.description,
      },
      {
        "@type": "FAQPage",
        mainEntity: l.faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="grid gap-10 pb-14 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <p className="text-sm text-muted">
            <Link href="/services" className="hover:text-foreground">Services</Link> / {l.crumb}
          </p>
          <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-5xl">{l.h1}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{l.intro}</p>
          {/* One main action (the demo), one secondary (a call). Email stays in the footer CTA. */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={l.primary?.href ?? l.demo.href}
              className="inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              {l.primary?.label ?? "Try the live demo"}
            </a>
            {!l.primary && (
              <a
                href="#enquire"
                className="inline-block rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:bg-card"
              >
                See it on your business
              </a>
            )}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {(l.trust ?? defaultTrust).map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <span aria-hidden className="text-accent">✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
        {l.sample ? <DemoChat sample={l.sample} href={l.demo.href} /> : l.visual}
      </section>

      <section id="enquire" className="scroll-mt-6 border-t border-line py-16">
        <SectionTitle>{l.form?.title ?? "See it on your own business"}</SectionTitle>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          {l.form?.text ??
            "Leave your details and I'll show you a working version on your own information. No call needed to start."}
        </p>
        <div className="mt-8 max-w-2xl">
          <EnquiryForm
            page={l.path}
            hint={l.formHint ?? "e.g. the same questions on the phone every day"}
            button={l.form?.button}
          />
        </div>
      </section>

      {l.options && (
        <section className="border-t border-line py-16">
          <SectionTitle>The options you have now</SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {l.options.map((o) => (
              <div key={o.title} className="rounded-2xl border border-line bg-card p-6">
                <h2 className="font-serif text-xl">{o.title}</h2>
                <ul className="mt-3 space-y-2">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-[15px] leading-relaxed text-muted">
                      <span aria-hidden className="text-accent">✕</span> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 font-serif text-2xl">There&apos;s a fourth option.</p>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
            {l.fourth ??
              "An assistant that answers from your own information, day and night, and hands you anything it shouldn't handle."}
          </p>
        </section>
      )}

      <section className="border-t border-line py-16">
        <SectionTitle>{l.problemsTitle ?? "Sound familiar?"}</SectionTitle>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {l.problems.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-serif text-2xl">{t}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <SectionTitle>{l.doesTitle}</SectionTitle>
        <ul className="mt-8 space-y-4">
          {l.does.map((d) => (
            <li key={d} className="flex gap-3 text-[15px] leading-relaxed">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {l.proof}

      <section className="border-t border-line py-16">
        <SectionTitle>See it working</SectionTitle>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">{l.demo.text}</p>
        <a href={l.demo.href} className="group mt-5 inline-block text-sm font-medium text-accent">
          {l.demo.label} <Arrow />
        </a>
      </section>

      <ProcessSection steps={l.steps} />

      <section className="border-t border-line py-16">
        <SectionTitle>Who builds it</SectionTitle>
        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed">
          <p>
            Hi, I&apos;m Adjetei. I&apos;m an AI engineer in London with an MSc in AI and seven years shipping production
            software. I&apos;m a sole trader, so the person on your first call is the person who{" "}
            {l.builds ?? "builds your assistant"} and looks after it afterwards.
          </p>
          <p className="text-muted">
            Every demo on this site is something I built and run. Try one before we talk, and ask it the awkward
            questions your customers ask.
          </p>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <SectionTitle>Questions</SectionTitle>
        <div className="mt-8 space-y-6">
          {l.faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="font-medium">{q}</h3>
              <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-muted">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {l.ownership ? <OwnershipNote items={l.ownership} /> : <PrivacyNote />}

      <ContactCta />
    </>
  );
}

export type ChatSample = { caption: string; lines: ["guest" | "ai", string][] };

/** A short exchange from a live demo, as a card that opens the demo. */
export function DemoChat({ sample, href }: { sample: ChatSample; href: string }) {
  return (
    <a
      href={href}
      className="block rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:shadow-md"
      aria-label={`${sample.caption}. Open the live demo`}
    >
      <p className="text-xs uppercase tracking-wide text-muted">{sample.caption}</p>
      <div className="mt-4 space-y-3">
        {sample.lines.map(([who, text], i) => (
          <p
            key={i}
            className={
              who === "guest"
                ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-4 py-2.5 text-[14px] leading-snug text-white"
                : "max-w-[90%] rounded-2xl rounded-bl-sm border border-line bg-background px-4 py-2.5 text-[14px] leading-snug"
            }
          >
            {text}
          </p>
        ))}
      </div>
      <p className="mt-4 text-sm font-medium text-accent">
        Try it yourself <Arrow />
      </p>
    </a>
  );
}

/** Shown under the hero buttons unless a page sets its own. Every line must stay true (offer.md). */
export const defaultTrust = [
  "Free 30-minute call",
  "See it work on your own information first",
  "Fixed price, agreed before work starts",
];

/** Same where-and-how-much answers on every landing page. */
export const commonFaqs: [string, string][] = [
  [
    "Who will I be dealing with?",
    "Me, Adjetei Martey. I'm an AI engineer and a sole trader based in London, so the person you speak to on the first call is the person who builds and looks after it. MSc in AI, and seven years shipping production software.",
  ],
  [
    "Where are you based? Do you work with businesses elsewhere?",
    "I'm in London, and everything is set up and run remotely, so I work with businesses anywhere in the UK and abroad.",
  ],
  [
    "How much does it cost?",
    "A fixed price, agreed in writing before any work starts, so there are no surprises. It depends on what you need, so we work it out on a free call, after you've seen the proof of concept on your own information.",
  ],
];

function OwnershipNote({ items }: { items: { title: string; text: string }[] }) {
  return (
    <section className="border-t border-line py-16">
      <SectionTitle>You own it</SectionTitle>
      <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {items.map((p) => (
          <div key={p.title}>
            <h3 className="font-medium">{p.title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
