// All content below is demo/placeholder data for the landing page.

export const paper = {
  name: "The Daily Press",
  tagline: "Design Dispatches from the Desk of Marcus Quill",
  edition: "Weekend Edition",
  volume: "Vol. XII",
  issue: "No. 47",
  price: "Free to Read",
  city: "Portland, Oregon",
  established: "Est. 2014",
};

export const designer = {
  name: "Marcus Quill",
  role: "Independent Graphic Designer & Brand Identity Specialist",
  email: "studio@marcusquill.design",
  phone: "(503) 555-0142",
  location: "Portland, OR — Working worldwide",
  socials: [
    { label: "Instagram", handle: "@quill.studio" },
    { label: "Dribbble", handle: "marcusquill" },
    { label: "LinkedIn", handle: "in/marcusquill" },
  ],
};

export const nav = [
  { label: "Front Page", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Letters", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "11", label: "Years in Print" },
  { value: "240+", label: "Brands Shipped" },
  { value: "37", label: "Awards & Mentions" },
  { value: "98%", label: "Repeat Clients" },
];

export const about = {
  byline: "From the Editor's Desk",
  paragraphs: [
    "Marcus Quill has spent the better part of a decade turning blank pages into bold first impressions. What began as a one-man print shop in a Portland basement is now a sought-after studio for founders who want their brand to read like a front-page story — clear, confident, and impossible to ignore.",
    "His approach is refreshingly old-fashioned: listen first, sketch by hand, then sweat every kerning pair. The result is identity work that feels timeless rather than trendy, equally at home on a letterpress business card or a glowing app icon.",
    "When he isn't redrawing a wordmark for the ninth time, you'll find Marcus collecting vintage type specimens and arguing, passionately, about the Oxford comma.",
  ],
};

export type Service = {
  number: string;
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  {
    number: "01",
    title: "Brand Identity & Logo Design",
    summary:
      "Distinctive marks and full identity systems that give a young company the gravitas of an institution.",
    details: ["Logo & wordmark", "Color & type systems", "Brand guidelines"],
  },
  {
    number: "02",
    title: "Visual Identity Systems",
    summary:
      "Cohesive design languages — color, type, grid and motion — documented so any team can stay on-brand.",
    details: ["Design tokens", "Component library", "Usage playbook"],
  },
  {
    number: "03",
    title: "Print & Editorial Design",
    summary:
      "Magazines, reports, packaging and the kind of business card people refuse to throw away.",
    details: ["Layout & typesetting", "Packaging", "Print production"],
  },
  {
    number: "04",
    title: "Web & UI Design",
    summary:
      "Landing pages and product interfaces that turn first-time readers into loyal subscribers.",
    details: ["Landing pages", "Design systems", "Developer hand-off"],
  },
  {
    number: "05",
    title: "Illustration & Iconography",
    summary:
      "Custom spot illustrations and icon sets that give a brand a voice all its own.",
    details: ["Spot illustration", "Custom icon sets", "Editorial art"],
  },
  {
    number: "06",
    title: "Social & Campaign Kits",
    summary:
      "Templates and ad creative that keep a feed looking sharp without a full-time design hire.",
    details: ["Template kits", "Ad creative", "Motion snippets"],
  },
];

export type Pkg = {
  name: string;
  classified: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const packages: Pkg[] = [
  {
    name: "The Column",
    classified: "STARTER",
    price: "$1,200",
    cadence: "one-time project",
    blurb: "A sharp, single-story brand for solo founders and side projects.",
    features: [
      "Primary logo + 1 variation",
      "Color palette & type pairing",
      "1-page mini brand sheet",
      "2 revision rounds",
      "Print-ready file pack",
      "Delivered in ~2 weeks",
    ],
  },
  {
    name: "The Feature",
    classified: "MOST POPULAR",
    price: "$3,800",
    cadence: "one-time project",
    blurb: "The full front-page treatment for growing businesses ready to scale.",
    features: [
      "Complete logo suite",
      "Full visual identity system",
      "20-page brand guidelines",
      "Business card + stationery",
      "Social media starter kit",
      "4 revision rounds",
      "Delivered in ~5 weeks",
    ],
    featured: true,
  },
  {
    name: "The Front Page",
    classified: "PREMIUM",
    price: "$7,500+",
    cadence: "retainer or project",
    blurb: "An end-to-end brand + digital launch for funded teams and rebrands.",
    features: [
      "Everything in The Feature",
      "Custom illustration & iconography",
      "Landing page UI design",
      "Packaging or campaign kit",
      "Art direction & photo styling",
      "Unlimited revisions, 8 weeks",
      "Priority on-call support",
    ],
  },
];

export type Work = {
  title: string;
  client: string;
  category: string;
  caption: string;
  span: "wide" | "tall" | "normal";
};

export const portfolio: Work[] = [
  {
    title: "Ironwood Coffee Roasters",
    client: "Ironwood Co.",
    category: "Brand Identity",
    caption: "A full rebrand and bag system for a third-wave roaster, from logo to label.",
    span: "wide",
  },
  {
    title: "Meridian Type Quarterly",
    client: "Meridian Press",
    category: "Editorial",
    caption: "Art direction and layout for an independent typography magazine.",
    span: "normal",
  },
  {
    title: "Northwind Outfitters",
    client: "Northwind",
    category: "Packaging",
    caption: "Rugged packaging and a wayfinding crest for an outdoor apparel label.",
    span: "tall",
  },
  {
    title: "Lumen Health App",
    client: "Lumen",
    category: "Web & UI",
    caption: "Marketing site and product UI for a sleep-tracking startup.",
    span: "normal",
  },
  {
    title: "Verdant Botanical Gin",
    client: "Verdant Spirits",
    category: "Illustration",
    caption: "Hand-drawn botanical label art and a gold-foil bottle system.",
    span: "normal",
  },
  {
    title: "City Lights Film Festival",
    client: "City Lights",
    category: "Campaign",
    caption: "Poster series and full social campaign for an indie film festival.",
    span: "wide",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  title: string;
  location: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Marcus didn't just design a logo — he gave our café a personality customers actually talk about. Sales of branded merch tripled in a quarter.",
    author: "Dana Ellsworth",
    title: "Founder, Ironwood Coffee",
    location: "Seattle, WA",
  },
  {
    quote:
      "Working with The Daily Press felt like having a creative director, illustrator and strategist in one. Every deadline was met, every detail considered.",
    author: "Priya Nair",
    title: "CMO, Lumen Health",
    location: "Austin, TX",
  },
  {
    quote:
      "Our rebrand finally made us look like the company we always said we were. Investors noticed within the first pitch.",
    author: "Theo Marsh",
    title: "CEO, Northwind Outfitters",
    location: "Denver, CO",
  },
  {
    quote:
      "Genuinely the most thoughtful designer I've hired in fifteen years of publishing. The man cares about commas as much as I do.",
    author: "Helen Park",
    title: "Editor, Meridian Press",
    location: "Portland, OR",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "How does a typical project run?",
    a: "Every engagement starts with a short discovery call, followed by a written proposal. Once booked, you'll get a clear timeline, weekly check-ins, and a shared board where you can leave feedback at any hour — no chasing required.",
  },
  {
    q: "What do you need from me to begin?",
    a: "A deposit of 50%, any existing brand materials, and roughly an hour of your time for the kickoff. The more honest you are about what you love and loathe, the faster we land on the right direction.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes. Projects are split into a 50% deposit and 50% on delivery by default, and larger engagements can be broken into monthly installments. Retainer clients are billed monthly.",
  },
  {
    q: "Who owns the final files?",
    a: "You do. Once the final invoice is paid, full ownership and the complete file package — including editable source files — are transferred to you.",
  },
  {
    q: "Can you work with my developer or team?",
    a: "Absolutely. Design hand-off is built into every web project, with organized files, design tokens and a walkthrough so your engineers never have to guess.",
  },
];

export const closing = {
  headline: "Ready to Make the Front Page?",
  body: "Tell me about your project and I'll send back a no-pressure proposal within two business days. New stories booked one month in advance.",
  primaryCta: "Start a Project",
  secondaryCta: "Book a Free Call",
};
