import type { Metadata } from "next";
import { commonFaqs, LandingPage, type Landing } from "../landing";

/** Old site vs new site on a phone. Illustration only: no real business is shown. */
function PhoneCompare() {
  const phone = "rounded-[1.6rem] border-[6px] border-foreground/80 bg-white p-3 shadow-sm";
  return (
    <div className="grid grid-cols-2 gap-4" aria-label="Illustration: an old website and a new one on a phone">
      <figure>
        <div className={phone}>
          <p className="rounded bg-black/5 px-2 py-1 text-[10px] text-red-700">⚠ Not secure</p>
          <p className="mt-3 text-[9px] leading-tight text-muted">
            WELCOME TO OUR WEBSITE! Please call to book. Click here to download our menu (PDF, 4.2 MB). Opening times
            may vary over the festive period please phone…
          </p>
          <p className="mt-3 h-14 rounded bg-black/10" />
          <p className="mt-3 text-[9px] text-muted">© 2015</p>
        </div>
        <figcaption className="mt-2 text-center text-xs text-muted">Before</figcaption>
      </figure>
      <figure>
        <div className={phone}>
          <p className="rounded bg-black/5 px-2 py-1 text-[10px] text-muted">🔒 yourbusiness.co.uk</p>
          <p className="mt-3 font-serif text-lg leading-tight">Your business</p>
          <p className="mt-1 text-[11px] text-muted">Open today until 10pm</p>
          <p className="mt-3 rounded-full bg-accent py-1.5 text-center text-[11px] font-medium text-white">Book a table</p>
          <p className="mt-2 rounded-full border border-line py-1.5 text-center text-[11px]">See the menu</p>
          <p className="mt-3 text-[10px] text-muted">Starters · Mains · Allergens</p>
        </div>
        <figcaption className="mt-2 text-center text-xs text-muted">After</figcaption>
      </figure>
    </div>
  );
}

const l: Landing = {
  path: "/small-business-website",
  crumb: "Websites",
  service: "Website rebuild for small businesses",
  description:
    "A fast, secure website for your small business that works on any phone: your menu or prices as real pages instead of PDFs, a clear Book or Order button linked to the system you already use, and your domain stays yours. Fixed price, agreed upfront.",
  h1: "A website that works on phones, and gets you bookings.",
  intro:
    "Most people look you up on their phone. I rebuild small business websites so they load quickly, are secure, read properly on any phone, show your menu or prices as real pages instead of PDFs, and put a clear Book or Order button where people look first.",
  mailSubject: "New website for my business",
  askLabel: "Ask about your website",
  primary: { href: "#enquire", label: "Get a free homepage draft" },
  visual: <PhoneCompare />,
  trust: ["Works on any phone", "Menus and prices as real pages, not PDFs", "Fixed price, agreed before work starts"],
  options: [
    {
      title: "Keep the old site",
      points: ["Browsers may show 'Not secure'", "Pinch and zoom to read it", "PDF menus people won't open on a phone"],
    },
    {
      title: "Do it yourself",
      points: ["Evenings lost to templates", "You still write and lay out every page", "Booking and menus are left to you"],
    },
    {
      title: "Hire an agency",
      points: ["Agency prices and timelines", "Long contracts", "A wait for every small change"],
    },
  ],
  fourth:
    "A small, fast site built for you, around your own menu or prices, with the Book or Order button front and centre.",
  problemsTitle: "Sound familiar?",
  problems: [
    ["'Not secure' next to your name", "Without HTTPS, browsers warn visitors before they've read a word. Some will go back and pick someone else."],
    ["Pinch, zoom, give up", "A site built for desktop screens is hard to use on a phone, and that's where most people look you up."],
    ["The menu is a PDF", "PDFs are slow to open on a phone and awkward to read. A real web page loads straight away and is easier for search engines to read."],
    ["Where do I book?", "If the Book or Order button is hard to find, people ring instead, or don't bother."],
  ],
  doesTitle: "What you get",
  does: [
    "A fresh site that works on any phone, tablet or laptop, and loads quickly.",
    "Secure (HTTPS), so browsers stop warning your visitors.",
    "Your menu, price list or services as real web pages that read well on a phone, instead of PDFs to download.",
    "A clear Book, Order or Call button on every page, linked to the booking or ordering system you already use.",
    "Opening hours, address, map and contact details where people look for them, and help tidying your Google Business Profile.",
    "The basics search engines need: clear page titles and descriptions, and a sitemap, so Google understands what you do and where.",
    "Optional, now or later: an AI assistant on the site that answers customers' questions and hands anything unusual to you.",
  ],
  demo: {
    href: "/play/frontdesk",
    label: "Try the optional booking assistant",
    text: "This site is built with the same tools and approach: open it on your phone and see how it reads. If you'd like your new site to answer customers' questions as well, the booking assistant demo shows how that works, using a made-up restaurant.",
  },
  builds: "builds your site",
  steps: [
    { step: "Free call", text: "We talk through what your site needs to do: bookings, orders, enquiries or just being found. No obligation." },
    { step: "Homepage draft", text: "A draft of your new homepage built on your own content, so you can see it on your phone before committing to anything." },
    { step: "Plan and price", text: "A short written plan: which pages, what they do, how long it takes and a fixed price, agreed before the main work starts." },
    { step: "Build", text: "Pages you can click through on your own phone as I go. You tell me what to change." },
    { step: "Check and switch over", text: "Tested on phones and browsers, old page addresses pointed at the new pages so existing links keep working, then switched over." },
    { step: "Launch and look after it", text: "It goes live in your name, with clear notes on how it runs. I'm on hand for changes as your business changes." },
  ],
  ownership: [
    { title: "Your domain stays yours", text: "Your web address stays registered to you. The new site is pointed at it; nothing is transferred to me." },
    { title: "Your accounts, your site", text: "Hosting is set up in your name, so you keep everything if we ever stop working together." },
    { title: "Running costs upfront", text: "Before you agree to anything, you get the ongoing costs (hosting, domain renewal) in writing." },
    { title: "No long contract", text: "One fixed price for the build. Changes later are agreed as and when you need them." },
  ],
  formHint: "e.g. our site doesn't work well on phones and the menu is a PDF",
  faqs: [
    [
      "Will I lose my email or my web address?",
      "No. Your web address stays registered to you, and moving a website only changes where the address points for the site. Email is set up separately, and I check it still works before and after the switch.",
    ],
    [
      "Do I have to change my booking or ordering system?",
      "No. The new site links to the system you already use and makes the button easy to find. If you don't take bookings online yet, we can talk about options on the call.",
    ],
    [
      "Can I change the menu or prices myself?",
      "We agree that on the first call: an easy way for you to edit menus and prices yourself, or you send changes to me. Either way it's in the plan before the price is fixed.",
    ],
    [
      "Do I have to have AI?",
      "No. Plenty of businesses just need a good website, and that's all this is. The assistant is there if you want it, now or later.",
    ],
    ...commonFaqs,
  ],
};

export const metadata: Metadata = {
  title: "Small Business Website Rebuild, UK — Adjetei Martey",
  description: l.description,
  alternates: { canonical: l.path },
  openGraph: { url: l.path },
};

export default function Page() {
  return <LandingPage l={l} />;
}
