import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { commonFaqs, LandingPage, type Landing } from "../landing";
import { experience, featured, projects } from "../content";
import { Arrow, Chips, SectionTitle, UnstuckImages } from "../ui";

/** Beside the headline: the live product, not a mock-up. */
function UnstuckCard() {
  const img = featured.images[1];
  return (
    <a href="#unstuck" className="block rounded-2xl border border-line bg-card p-4 shadow-sm transition hover:shadow-md">
      <p className="text-xs uppercase tracking-wide text-muted">Built end to end: {featured.name}</p>
      <Image src={img.src} alt={img.alt} width={780} height={1688} className="mt-3 max-h-[420px] w-full rounded-xl object-cover object-top" />
      <p className="mt-3 text-sm text-muted">{featured.tagline}</p>
      <p className="mt-1 text-sm font-medium text-accent">
        How it&apos;s built <Arrow />
      </p>
    </a>
  );
}

function Proof() {
  const demos = projects.filter((p) => p.demo);
  return (
    <>
      <section id="unstuck" className="scroll-mt-6 border-t border-line py-16">
        <SectionTitle>Case study: {featured.name}</SectionTitle>
        <div className="mt-8 max-w-2xl">
          <p className="text-lg">{featured.tagline}</p>
          <p className="mt-1 text-sm text-accent">{featured.status}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{featured.summary}</p>
          <h3 className="mt-6 text-sm font-medium">What I built, on my own, from idea to live product</h3>
          <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-muted">
            {featured.built.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Chips items={featured.stack} />
          </div>
          <a href={featured.url} className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            letsunstuck.com <Arrow />
          </a>
        </div>
        <div className="mt-10">
          <UnstuckImages />
        </div>
      </section>

      <section className="border-t border-line py-16">
        <SectionTitle>Four more apps you can use right now</SectionTitle>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Each one is a complete app I designed, built and run: its own interface, AI pipeline, guard rails and
          hosting. Try them before we talk.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {demos.map((p) => (
            <Link key={p.name} href={p.demo!} className="group rounded-2xl border border-line bg-card p-6 transition hover:border-accent/50">
              <p className="text-xs uppercase tracking-wide text-muted">{p.kind}</p>
              <h3 className="mt-1 font-serif text-2xl">{p.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.forBusiness}</p>
              <p className="mt-4 text-sm font-medium text-accent">
                Try it live <Arrow />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16">
        <SectionTitle>Where I&apos;ve done this before</SectionTitle>
        <div className="mt-8 space-y-6">
          {experience.slice(0, 2).map((e) => (
            <div key={e.role + e.org}>
              <h3 className="font-medium">
                {e.role}, {e.org} <span className="font-normal text-muted">· {e.period}</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-muted">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const l: Landing = {
  path: "/ai-app-development",
  crumb: "AI apps and products",
  service: "End-to-end AI app development",
  description:
    "Freelance AI engineer (MSc AI) who builds AI apps end to end: scoping, the full product with accounts, database and AI features, testing on real data, launch and handover. For founders, startups and teams adding AI to a product. UK and remote.",
  h1: "From idea to a live AI app, built end to end.",
  intro:
    "For founders, startups and teams adding AI to a product. I scope it with you, build the whole thing (interface, accounts, database, the AI itself and the guard rails around it), test it on real data, launch it and hand it over. One engineer from first call to launch.",
  mailSubject: "AI app project",
  askLabel: "Tell me about your idea",
  primary: { href: "#enquire", label: "Tell me about your idea" },
  visual: <UnstuckCard />,
  trust: ["Free 30-minute call", "Fixed price per phase", "You own the code and accounts"],
  options: [
    { title: "Hire in-house", points: ["Months to find the right person", "A full salary before anything ships", "Still need product and AI skills in one"] },
    { title: "Use an agency", points: ["Account managers between you and the builder", "Agency rates and long contracts", "Hand-offs between teams"] },
    { title: "Glue a demo together", points: ["Works in the demo, breaks on real data", "No tests, no guard rails", "Hard to hand to anyone else"] },
  ],
  fourth:
    "One engineer who builds the whole product, tests the AI on your real data, and hands you code you can keep running.",
  problemsTitle: "Where AI projects usually stall",
  problems: [
    ["The demo works, real data doesn't", "A prompt that impresses in a meeting falls apart on messy, real inputs. It has to be tested on yours before launch."],
    ["AI is the easy 20%", "Accounts, data, permissions, notifications, payments and hosting are most of a real product, and most of the work."],
    ["Nobody can say if it's right", "Without test sets and checks, you can't tell whether a change made the AI better or worse."],
    ["It makes things up", "Answers need to come from your data, with sources, refusals and hand-offs to a person when it isn't sure."],
  ],
  doesTitle: "What you get",
  does: [
    "Scoping: what the app must do, who it's for, what data it uses and what 'good' looks like, written down before the build.",
    "The full product: web app, accounts and permissions, database, notifications and payments if you need them.",
    "The AI at the core: language models, document search with sources (RAG), data extraction, agents that call your tools, or recommendations, whichever the problem needs.",
    "Guard rails: answers grounded in your data, structured outputs that are validated, limits on cost and usage, and hand-offs to people.",
    "Tests on your real data, so you can see how well it works and catch it getting worse.",
    "Launch on your own accounts, with the code, notes and a walkthrough, so your team or the next developer can carry on.",
  ],
  proof: <Proof />,
  demo: {
    href: "https://letsunstuck.com",
    label: "Open Unstuck",
    text: "Unstuck is live in an invite-only beta. The four demos above run on this site, so you can try them now and ask me how any part of them works.",
  },
  builds: "builds your product",
  steps: [
    { step: "Free call", text: "You tell me the idea or the problem. I'll tell you honestly what AI can and can't do for it, and roughly what it would take." },
    { step: "Scope", text: "A short written spec: users, features, data, how we'll judge the AI, and what's in the first version and what waits." },
    { step: "Prototype on real data", text: "The riskiest part first, usually the AI itself, working on your own data, so we know it works before building around it." },
    { step: "Build in phases", text: "A fixed price per phase, with working versions you can use as I go, not one big reveal at the end." },
    { step: "Test and harden", text: "Test sets from real examples, error handling, limits and monitoring, so it behaves when real users arrive." },
    { step: "Launch and hand over", text: "Live on your accounts, with the code, clear notes and a walkthrough. I can stay on to iterate, or hand it to your team." },
  ],
  ownership: [
    { title: "You own the code", text: "It lives in your repository, and the hosting, database and AI provider accounts are in your name." },
    { title: "No lock-in", text: "Standard, widely used tools (TypeScript, Python, Next.js, Postgres), so any good developer can pick it up." },
    { title: "Your data isn't used to train AI", text: "I build on business AI services that don't train on your data by default, and keep data in the UK or EU where the provider offers it." },
    { title: "Built for UK GDPR", text: "It collects only what it needs, and you can export or delete data when you want." },
  ],
  formHint: "e.g. an app that turns X into Y, or adding AI search to our product",
  form: {
    title: "Tell me about your idea",
    text: "A few lines is enough: what you want to build or fix, and who it's for. I'll reply within one working day with honest thoughts and some questions.",
    button: "Send my idea",
  },
  faqs: [
    [
      "Can you add AI to a product we already have?",
      "Yes. I can work in your codebase alongside your team, or build the AI part as a separate service your app calls. We decide which on the first call.",
    ],
    [
      "Which AI models do you use?",
      "Whichever fits the job and the budget. Mostly Anthropic's Claude and OpenAI's models, and open models where cost, privacy or control matter more.",
    ],
    [
      "How do you stop it making things up?",
      "By grounding answers in your own data and showing sources, validating structured outputs, letting it say 'I don't know' and hand over to a person, and testing it on real examples before launch.",
    ],
    [
      "Do I own everything at the end?",
      "Yes: the code, the accounts and the data. You get notes and a walkthrough so your team or another developer can carry on.",
    ],
    ...commonFaqs,
  ],
};

export const metadata: Metadata = {
  title: "AI App Development, End to End — Freelance AI Engineer, UK — Adjetei Martey",
  description: l.description,
  alternates: { canonical: l.path },
  openGraph: { url: l.path },
};

export default function Page() {
  return <LandingPage l={l} />;
}
