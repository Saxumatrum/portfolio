import Link from "next/link";
import { AboutMotif, ServicesMotif, WorkMotif } from "./art";
import { experience, featured, homeSample, pitch, profile, projects } from "./content";
import { DemoChat, defaultTrust } from "./landing";
import { Arrow, AvailabilityBadge, BookButton } from "./ui";

// Home is a front door: who I am, then three ways in. Detail lives on the
// other pages so this one never turns into a long scroll.
const forWho: [string, string][] = [
  ["Restaurants", "/restaurant-booking-assistant"],
  ["Salons and clinics", "/salon-clinic-booking-assistant"],
  ["Trades", "/trades-booking-assistant"],
  ["Invoices and paperwork", "/automate-invoice-data-entry"],
  ["Websites", "/small-business-website"],
];
const forTeams: [string, string][] = [
  ["AI apps, end to end", "/ai-app-development"],
  ["Everything I build", "/services"],
];

export default function Home() {
  const demos = projects.filter((p) => p.demo).length;
  const now = experience[0];

  const doors = [
    {
      href: "/work",
      title: "Work",
      text: `${featured.name} plus ${demos} AI apps you can try live in your browser.`,
      Motif: WorkMotif,
      tint: "bg-sun/15",
    },
    {
      href: "/services",
      title: "Services",
      text: "Customer assistants, data entry and websites for small businesses, and AI apps built end to end for founders and teams.",
      Motif: ServicesMotif,
      tint: "bg-rose/15",
    },
    {
      href: "/about",
      title: "About",
      text: `${now.role} at ${now.org}. Before that, seven years shipping production software. MSc AI, Distinction.`,
      Motif: AboutMotif,
      tint: "bg-sage/15",
    },
  ];

  return (
    <>
      <section className="grid items-center gap-10 pb-16 pt-10 sm:pt-16 md:grid-cols-[1.15fr_1fr]">
        <div>
          <AvailabilityBadge />
          <p className="mt-6 text-sm text-muted">
            {profile.role} · {profile.location}
          </p>
          <h1 className="mt-3 font-serif text-[2.4rem] leading-[1.05] tracking-tight sm:text-[3.4rem]">
            {pitch.title} <span className="italic text-accent">{pitch.accent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{pitch.text}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a href="/play/frontdesk" className="rounded-full bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90">
              Try the live demo
            </a>
            {profile.booking ? (
              <BookButton />
            ) : (
              <a
                href={`mailto:${profile.email}?subject=Project enquiry`}
                className="rounded-full border border-line bg-card px-5 py-2.5 hover:border-accent"
              >
                Get in touch
              </a>
            )}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {defaultTrust.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <span aria-hidden className="text-accent">✓</span> {t}
              </li>
            ))}
          </ul>
          {/* Send each kind of business straight to the page written for it. */}
          {[
            ["Small businesses", forWho],
            ["Founders and teams", forTeams],
          ].map(([who, links]) => (
            <p key={who as string} className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm first-of-type:mt-6">
              <span className="text-muted">{who as string}:</span>
              {(links as [string, string][]).map(([label, href]) => (
                <Link key={href} href={href} className="group font-medium text-accent">
                  {label} <Arrow />
                </Link>
              ))}
            </p>
          ))}
        </div>
        <DemoChat sample={homeSample} href="/play/frontdesk" />
      </section>

      <section className="grid gap-4 pb-20 sm:grid-cols-3">
        {doors.map(({ href, title, text, Motif, tint }) => (
          <Link
            key={href}
            href={href}
            className={`group flex flex-col rounded-3xl border border-line ${tint} p-6 transition hover:-translate-y-0.5 hover:border-accent/50`}
          >
            <Motif className="h-16 w-16" />
            <h2 className="mt-5 font-serif text-3xl">{title}</h2>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{text}</p>
            <p className="mt-5 text-sm font-medium text-accent">
              Open <Arrow />
            </p>
          </Link>
        ))}
      </section>
    </>
  );
}
