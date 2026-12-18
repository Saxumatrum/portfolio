import type { Metadata } from "next";
import { commonFaqs, LandingPage, type Landing } from "../landing";

const l: Landing = {
  path: "/salon-clinic-booking-assistant",
  crumb: "Salons and clinics",
  service: "AI appointment booking assistant for salons and clinics",
  description:
    "An AI receptionist for your salon, barbers, beauty or private clinic: answers questions about treatments, prices and opening hours on your website or WhatsApp, gets clients booked in, and passes anything unusual to your team. Works alongside the booking system you already use. Try the live demo.",
  h1: "An AI receptionist for your salon or clinic.",
  intro:
    "A receptionist on your website or WhatsApp that answers clients' questions while you're with a client, or after you've closed, then gets them booked in. Already book online? It sends them to your booking page. If you don't, it can take the booking itself. It works from your own price list and rules, and passes anything it shouldn't handle to you.",
  mailSubject: "Booking assistant for my salon or clinic",
  askLabel: "Ask about your business",
  sample: {
    caption: "In the demo: Willow Room, a made-up salon and skin clinic",
    lines: [
      ["guest", "Can I book a full head colour for Saturday?"],
      ["ai", "Full head colour is £95 and takes about 2 hours. It needs a free 5-minute patch test at least 48 hours before, unless you've had one here in the last 6 months. Have you?"],
      ["guest", "No, not yet."],
      ["ai", "Patch tests are walk-in during opening hours. Pop in for it by Thursday, then I can book your colour for Saturday."],
    ],
  },
  options: [
    { title: "Answer between clients", points: ["Gloves off, phone on", "The client in the chair waits", "Prices and patch tests explained again"] },
    { title: "Let it go to voicemail", points: ["Most people don't leave a message", "They book wherever answers", "Evenings fill up with callbacks"] },
    { title: "Pay for reception cover", points: ["A wage for the busy hours", "Nobody there after closing", "Still needs your price list and rules"] },
  ],
  problems: [
    ["You can't answer mid-appointment", "Your hands are busy, the phone rings out, and the client books somewhere that picked up."],
    ["The same questions, every day", "How much is a full head of highlights? Do you do patch tests? Is there parking? Are you open Saturday?"],
    ["Questions come before the booking", "Clients message to ask about price, timing or patch tests before they book, and someone has to stop and reply. Some never hear back in time."],
    ["Some questions need a person", "Medical history, skin reactions, complaints and refunds should go to you, not be guessed at."],
  ],
  doesTitle: "What the receptionist does",
  does: [
    "Answers questions about your treatments, prices, opening hours, location and policies, using only the information you give it.",
    "Once the question is answered, sends the client to your online booking page to pick a time.",
    "No online booking? It checks free slots instead, offers the nearest times if one is taken, and books the appointment once the client confirms.",
    "Follows your rules: closed days, how far ahead people can book, which treatments need a consultation or a patch test first.",
    "Passes health questions, complaints, refunds and anything unusual to you with a one-line summary, instead of answering them itself.",
    "Shows you every booking and hand-off, and what it looked up to answer each question.",
  ],
  demo: {
    href: "/play/frontdesk/salon",
    label: "Open the salon and clinic demo",
    text: "The demo is set up for Willow Room, a made-up hair, beauty and skin clinic with four team members. Ask for a cut with a particular stylist, book a colour and watch it check for a patch test, ask for microneedling and see it offer a consultation first, or ask a pregnancy question and watch it pass you to the nurse instead of guessing. The owner's view shows each appointment and every step the AI took.",
  },
  formHint: "e.g. price and treatment questions while I'm with a client",
  faqs: [
    [
      "Will it give clients medical or treatment advice?",
      "No. It answers factual questions from your own information, like prices, times and what a treatment involves as you describe it. Anything about someone's health, skin or suitability goes to you.",
    ],
    [
      "Where does it live?",
      "On your website as a chat window, and on WhatsApp if you want it there too. Clients don't need to download anything.",
    ],
    [
      "I already have online booking. Do I still need this?",
      "Your booking page takes bookings, but it doesn't answer questions. This answers what clients ask first, on your website or WhatsApp, then sends them to your booking page. It works alongside the system you already use, so nothing changes for your team.",
    ],
    [
      "Can it book straight into my booking system?",
      "Often, depending on the system. We look at what you use on the first call and I'll tell you plainly what's possible.",
    ],
    [
      "Does it work for barbers, nail bars, physios and dentists?",
      "The same approach works for any business that books appointments and answers the same questions every day. We set it up around your own services and rules.",
    ],
    ...commonFaqs,
  ],
};

export const metadata: Metadata = {
  title: "AI Booking Assistant for Salons and Clinics — Adjetei Martey",
  description: l.description,
  alternates: { canonical: l.path },
  openGraph: { url: l.path },
};

export default function Page() {
  return <LandingPage l={l} />;
}
