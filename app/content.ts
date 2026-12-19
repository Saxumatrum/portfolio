// Everything the page says lives here, so updating the portfolio is an edit
// to this file only. Keep it in line with the CV: nothing here should be a
// claim that can't be defended in an interview.

export const profile = {
  name: "Adjetei Martey",
  role: "AI Engineer",
  location: "London",
  email: "hello@adjetei.com",
  // Google Calendar appointment schedule (adjetei@ calendar): Share -> copy link. Empty = no booking buttons, no /book.
  booking: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2KYuA0h_HfoyzsEF5dXbHFmWUuu-sXdb_ZZ7Lph1N2DKtkVDcb4BaKazOgbzpwKIOOHp5sDDln",
  github: "https://github.com/saxumatrum",
  cv: "/adjetei-martey-cv.pdf",
  headline: "I build AI products that people actually use.",
  intro:
    "Software engineer with an MSc in Artificial Intelligence (Distinction). Since 2019 I've shipped production software, from recommendation models on live customer data to LLM apps with retrieval, tool-calling agents and structured extraction.",
  // Shown as a badge on the home page and on /services (clients). Recruiters get /hire instead.
  availability: "Taking on projects · based in London, working across the UK",
  hiring: "Open to AI / ML engineering roles · remote",
};

// Home hero: for clients (2026-12-13: user dropped recruiters as a home-page audience; they have /hire).
// Leads with one concrete outcome, the booking assistant; the other services are one line.
export const pitch = {
  title: "AI that does real work,",
  accent: "from assistants to whole apps.",
  text: "For small businesses: assistants that answer your customers, data entry that runs itself, and websites that work on phones. For founders and teams: AI apps built end to end, from idea to launch.",
};

// Beside the home headline. Same exchange as the restaurant page; must match the FrontDesk demo's data.
export const homeSample = {
  caption: "In the demo: Ember & Fig, a made-up restaurant",
  lines: [
    ["guest", "Is the squash vegan?"],
    ["ai", "Yes, the ember-roast squash with romesco is vegan. It contains nuts and sulphites, so tell me if anyone has an allergy."],
    ["guest", "Great. Table for 12 on Friday?"],
    ["ai", "Groups over 8 are booked by our team. I'll pass them your details with a short summary so they can get back to you."],
  ] as ["guest" | "ai", string][],
};

// Short data note on /services and the landing pages. Only promises that hold for every build.
export const privacy = [
  {
    title: "It runs on your accounts",
    text: "The app, its database and the AI provider account are set up in your name, so your customers' data stays with you, and you keep everything if we stop working together.",
  },
  {
    title: "Built for UK GDPR",
    text: "It collects only what the job needs, keeps it for a set time, and you can export or delete it whenever you want.",
  },
  {
    title: "Not used to train AI",
    text: "I build on business AI services (such as Anthropic's and OpenAI's APIs) that don't train their models on your data by default.",
  },
  {
    title: "UK or EU hosting",
    text: "Where a provider offers a UK or EU region, your data is stored there.",
  },
];

// Freelance offer on /services. `short` labels the chip on the home page, which links to #<slug(title)>. `proof` names a project on the Work page that
// shows the service working; keep every line backed by something real.
export const services = [
  {
    title: "Bookings and enquiries on autopilot",
    short: "Bookings and enquiries",
    pitch:
      "An assistant on your website or WhatsApp that answers menu, price and opening-hours questions, gets customers booked in, through your existing booking page or straight into your diary, and passes anything unusual to you with a one-line summary.",
    proof: { name: "FrontDesk", href: "/play/frontdesk" },
    group: "small",
    more: [
      { name: "For restaurants", href: "/restaurant-booking-assistant" },
      { name: "For salons and clinics", href: "/salon-clinic-booking-assistant" },
      { name: "For trades", href: "/trades-booking-assistant" },
    ],
  },
  {
    title: "Chat with your documents",
    short: "Document assistants",
    pitch:
      "An assistant that answers questions from your own policies, manuals or contracts, and shows the exact passage each answer came from, so your team can check it.",
    proof: { name: "docuchat", href: "/play/docuchat" },
    group: "teams",
  },
  {
    title: "Automate data entry",
    short: "Data entry",
    pitch:
      "Turn invoices, receipts, CVs or forms into clean, checked data you can drop into a spreadsheet or your own system, instead of typing it in by hand.",
    proof: { name: "Extractly", href: "/play/extractly" },
    group: "small",
    more: [{ name: "Invoices and receipts", href: "/automate-invoice-data-entry" }],
  },
  {
    title: "AI support triage",
    short: "Support triage",
    pitch:
      "Sort incoming support tickets by urgency, find the right help article and draft a reply for a person to approve, with every step visible.",
    proof: { name: "TriagePilot", href: "/play/triagepilot" },
    group: "teams",
  },
  {
    title: "Build your AI product, end to end",
    short: "AI apps and products",
    pitch:
      "From idea to a live app: scoping, accounts, database, notifications and payments, the AI at the core with its guard rails, tests on your real data, launch and handover. Unstuck is the one I built for myself.",
    proof: { name: "Unstuck", href: "/ai-app-development" },
    group: "teams",
  },
  {
    title: "A website that works on phones",
    short: "Websites",
    pitch:
      "A fast, secure site for your business that reads properly on any phone, with your menu or prices as real pages instead of PDFs and a clear Book or Order button linked to the system you already use.",
    proof: { name: "before and after", href: "/small-business-website" },
    group: "small",
  },
];

// How a project runs, shown on /services and every landing page (ProcessSection in ui.tsx).
export const steps = [
  { step: "Free call", text: "We talk through what's taking up your time. I'll tell you honestly whether AI is the right fit, and if it isn't." },
  { step: "Proof of concept", text: "A small working version built on your own information, like your menu, price list or documents, so you can see it work before committing to the full build." },
  { step: "Plan and price", text: "A short written plan: what gets built, how long it takes and a fixed price, agreed before the main work starts." },
  { step: "Build", text: "Working versions you can try as I go, not one big reveal at the end. You tell me what to change." },
  { step: "Test on real questions", text: "We try it on the questions your customers actually ask, check every answer, and fix what it gets wrong before anyone outside sees it." },
  { step: "Launch and look after it", text: "It goes live, and you get your code, your accounts and clear notes on how it runs. I'm on hand to adjust it as your business changes." },
];

export const featured = {
  name: "Unstuck",
  tagline: "An AI to-do app for people who freeze at a long list.",
  url: "https://letsunstuck.com",
  status: "Live · invite-only beta",
  summary:
    "You throw your whole messy list at it. It groups the tasks into batches you can do in one go, picks where to start, breaks scary tasks into small steps, and writes the exact words for phone calls and emails, with nothing left for you to fill in.",
  built: [
    "LLM pipeline that sorts, batches and breaks down tasks, with call and email scripts that tell admin calls apart from personal ones",
    "Accounts and cross-device sync on Supabase, with row-level security and a code-based closed beta",
    "Reminders that arrive as real push notifications, sent by scheduled jobs",
    "Focus mode, voice input, accessibility settings and five languages",
  ],
  stack: ["Next.js", "TypeScript", "AI SDK", "Claude", "Supabase", "Web Push", "Vercel"],
  images: [
    { src: "/work/unstuck-input.png", alt: "Unstuck: adding a messy list of tasks, with one marked as tough" },
    { src: "/work/unstuck-results.png", alt: "Unstuck: tasks sorted into batches, with the first one highlighted as Now" },
  ],
};

// `demo` is a live version under /play (see next.config.ts) and gets a full
// card on /work; projects without one are listed under "Research & ML".
// `image` is a 16:10 screenshot of the demo in use. `forBusiness` is the
// plain-English line for clients, shown above the technical summary.
export const projects: {
  name: string;
  kind: string;
  forBusiness?: string;
  summary: string;
  stack: string[];
  repo: string;
  demo?: string;
  image?: { src: string; alt: string };
}[] = [
  {
    name: "FrontDesk",
    kind: "Booking agent",
    forBusiness: "Answers your customers' questions and takes bookings day and night, and hands the tricky ones to you.",
    summary:
      "An AI front desk with three demo businesses, each with its own data, rules and tools: a restaurant (menu, allergens, tables), a salon and skin clinic (team diary, patch tests, consultations, health questions to the nurse) and a plumbing firm (postcode checks, visit windows, fixed prices, gas emergencies escalated). It books only after the customer confirms, and the owner's view shows bookings, hand-offs and every tool call.",
    stack: ["AI SDK", "Tool calling", "Next.js"],
    repo: "https://github.com/saxumatrum/frontdesk",
    demo: "/play/frontdesk",
    image: {
      src: "/work/frontdesk.webp",
      alt: "FrontDesk: a guest books a table for six with a nut allergy noted, and the booking appears in the owner's view",
    },
  },
  {
    name: "TriagePilot",
    kind: "Tool-calling agent",
    forBusiness: "Sorts your support inbox and drafts replies for your team to approve.",
    summary:
      "An agent that triages support tickets step by step: it classifies the ticket, searches a knowledge base, then drafts a reply. Every tool call and result is shown as an inspectable trace.",
    stack: ["AI SDK", "Next.js", "TypeScript"],
    repo: "https://github.com/saxumatrum/triagepilot",
    demo: "/play/triagepilot",
    image: {
      src: "/work/triagepilot.webp",
      alt: "TriagePilot: the agent trace, with the classify tool rating an API outage as urgent",
    },
  },
  {
    name: "docuchat",
    kind: "RAG",
    forBusiness: "Lets your staff get answers from your own documents in seconds, with sources.",
    summary:
      "Upload PDFs, Word docs or notes and ask questions. Answers come only from your documents, with citations to the exact chunk they came from. Hand-rolled chunking, embeddings and cosine retrieval, no vector database.",
    stack: ["AI SDK", "Embeddings", "Next.js"],
    repo: "https://github.com/saxumatrum/docuchat",
    demo: "/play/docuchat",
    image: {
      src: "/work/docuchat.webp",
      alt: "docuchat: an answer about annual leave from a sample handbook, with cited source chunks",
    },
  },
  {
    name: "Extractly",
    kind: "Structured extraction",
    forBusiness: "Turns piles of invoices and forms into spreadsheet-ready data, no retyping.",
    summary:
      "Turns invoices, receipts and CVs (images or PDFs) into clean, schema-validated JSON using a vision model, with inline editing and CSV or JSON export.",
    stack: ["Vision LLM", "Zod", "Next.js"],
    repo: "https://github.com/saxumatrum/extractly",
    demo: "/play/extractly",
    image: {
      src: "/work/extractly.webp",
      alt: "Extractly: fields and line items extracted from a sample invoice, ready to edit and export",
    },
  },
  {
    name: "Chest X-ray classifier",
    kind: "Computer vision",
    summary:
      "DenseNet121 (the CheXNet architecture) fine-tuned on NIH ChestX-ray14 to spot 14 findings at once, trained with BCE loss and evaluated with per-label AUROC.",
    stack: ["PyTorch", "DenseNet", "Multilabel"],
    repo: "https://github.com/saxumatrum/chest-xray-multilabel",
  },
  {
    name: "Facial emotion recognition",
    kind: "Computer vision",
    summary:
      "Reads seven emotions from face images in FER2013. A VGG19 fine-tuned with class-weighted loss reached 68.6% accuracy, against 52.7% for a custom CNN built from scratch.",
    stack: ["PyTorch", "fastai", "Transfer learning"],
    repo: "https://github.com/saxumatrum/fer2013",
  },
];

export const experience = [
  {
    role: "CTO",
    org: "Rumate",
    period: "Apr 2026 – now",
    points: [
      "Look after data, scoring and ML at an early-stage startup that rates rental buildings",
      "Built the pipelines that pull public building records and reviews into its scores",
    ],
  },
  {
    role: "Senior Software Engineer",
    org: "Nguvu Global",
    period: "2022 – 2026",
    points: [
      "Led the design and deployment of recommendation models that target a base of around 10,000 customers from their transaction data",
      "Built the product's first generative AI feature: a customer support chatbot prototype on Anthropic's API",
      "Cut database query times by about 40% by indexing high-traffic queries",
    ],
  },
  {
    role: "Software Engineer",
    org: "Nguvu Global",
    period: "2019 – 2022",
    points: [
      "Designed and shipped the first recommendation model for customer targeting",
      "Built customer-facing platform features in a six-person engineering team",
    ],
  },
];

export const education = [
  {
    degree: "MSc Artificial Intelligence, Distinction",
    org: "University of Kent",
    year: "2023",
    note: "Thesis: ML models (random forests, XGBoost) to find genetic interactions behind ageing under dietary restriction.",
  },
  {
    degree: "BSc Information Technology",
    org: "University of Ghana",
    year: "2021",
    note: "Project: COVID-19 forecasting with ARIMA and LSTM models.",
  },
];

export const skills = [
  { group: "AI & ML", items: "LLM apps, RAG, tool-calling agents, embeddings, PyTorch, TensorFlow, scikit-learn, Hugging Face" },
  { group: "Languages", items: "Python, TypeScript, SQL, Java, C++" },
  { group: "Platforms", items: "Next.js, Supabase, Postgres, MongoDB, Docker, AWS, GCP, Azure, Vercel" },
];

// URL fragment for a heading, e.g. "Automate data entry" -> "automate-data-entry".
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
