import type { Metadata } from "next";
import Link from "next/link";
import { profile, services, slug } from "../content";
import { Arrow, AvailabilityBadge, BookButton, ContactCta, PrivacyNote, ProcessSection, SectionTitle } from "../ui";
import { ServicesMotif } from "../art";

export const metadata: Metadata = {
  title: "AI Services for Small Businesses — Adjetei Martey",
  description:
    "Freelance AI engineer for businesses in the UK and worldwide: booking and enquiry assistants, automated data entry and websites for small businesses; end-to-end AI apps, document assistants and support triage for founders and teams. Free call to start.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <section className="relative pb-14 pt-14 sm:pt-20">
        <ServicesMotif className="absolute right-0 top-14 hidden h-28 w-28 sm:block" />
        <AvailabilityBadge />
        <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-5xl">
          AI that does real work for your business.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          For small businesses that want the hours back, and for founders and teams building an AI product. Every
          service below has a working demo or a live product you can try before we talk.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookButton primary />
          <a
            href={`mailto:${profile.email}?subject=Project enquiry`}
            className={
              profile.booking
                ? "inline-block rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium hover:border-accent"
                : "inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
            }
          >
            Tell me about your project
          </a>
        </div>
      </section>

      {(
        [
          ["small", "For small businesses", "Answer customers, stop retyping paperwork, and get a website that works on phones."],
          ["teams", "For founders and teams", "AI apps built end to end, and AI added to the products and processes you already have."],
        ] as const
      ).map(([group, heading, blurb]) => (
      <section key={group} className="border-t border-line py-16">
        <SectionTitle>{heading}</SectionTitle>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{blurb}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.filter((s) => s.group === group).map((s) => (
            <div key={s.title} id={slug(s.title)} className="flex scroll-mt-24 flex-col rounded-2xl border border-line bg-card p-6">
              <h2 className="font-serif text-2xl">{s.title}</h2>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{s.pitch}</p>
              <Link href={s.proof.href} className="group mt-5 text-sm font-medium text-accent">
                See it working: {s.proof.name} <Arrow />
              </Link>
              {"more" in s &&
                s.more?.map((m) => (
                  <Link key={m.href} href={m.href} className="group mt-2 text-sm font-medium text-accent">
                    {m.name} <Arrow />
                  </Link>
                ))}
            </div>
          ))}
        </div>
      </section>
      ))}

      <ProcessSection />

      <PrivacyNote />

      <ContactCta />
    </>
  );
}
