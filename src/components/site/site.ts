import { faqs, faqSets, firstProjectsOffer, pressOffer, serviceFamilies, siteConfig, type FaqItem } from "@/lib/data";

// Services, FAQ groups and page names for the site. Pages and blocks read from here.

// "Schedule a call": the booking calendar once there is one, otherwise the contact form.
export const callHref = () => siteConfig.bookingUrl || "/contact?for=call";

// The arch shows the middle Reel first, so the most-watched one (first in the data) goes in the
// middle, the next to its right, the next to its left, and so on outwards.
export function fanOrder<T>(items: T[]): T[] {
  const left: T[] = [];
  const right: T[] = [];
  items.slice(1).forEach((item, i) => (i % 2 === 0 ? right : left).push(item));
  return items.length ? [...left.reverse(), items[0], ...right] : items;
}

// ------------------------------------------------------------------------------ services

export type Service = {
  slug: string;
  side: "creative" | "local" | "digital";
  name: string;
  short: string;
  headline: string;
  intro: string;
  forWho: string;
  includes: string[];
  notes: string[];
  feature?: "presskit" | "photos" | "sites" | "reels" | "concepts" | "lanes";
  faq: FaqItem[];
  /** Where the price starts, shown on the service page only. Leave out for "quoted per project".
   *  `fixed` is for one set price (no "exact price after a call" line). */
  price?: { from: string; detail: string; fixed?: boolean };
};

// Prices come from the price lists in data.ts, so a change there shows here too.
const priceOf = (family: string, variant: string) => {
  const found = serviceFamilies.find((f) => f.slug === family)?.variants.find((v) => v.name === variant);
  if (!found) throw new Error(`No price for ${family} / ${variant}`);
  return found.price;
};
const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const places = firstProjectsOffer.placesOpen;
const placesWord = places ? (NUMBER_WORDS[places] ?? String(places)) : "";

const q = (question: string): FaqItem => {
  const all = [...faqSets.general, ...faqSets.creative, ...faqSets.local, ...EXTRA_FAQS];
  const found = all.find((f) => f.question === question);
  if (!found) throw new Error(`No FAQ called "${question}"`);
  return found;
};

// Older questions, rewritten in Jackson's own voice for the new site.
export const EXTRA_FAQS: FaqItem[] = [
  {
    question: "How long does a website take?",
    answer:
      "A business website usually takes four to six weeks from the first call. Bigger builds take longer, and the timeline is agreed in writing before anything starts.",
  },
  {
    question: "Do I own the website?",
    answer:
      "Yes. Once it's paid for, you own the design, the code and the words. It's built on open, portable technology, so you're never locked in.",
  },
  {
    question: "Can you work with my existing website?",
    answer: "Yes. Often it's better to improve what you have than start again. A short look shows what's worth keeping.",
  },
  {
    question: "Do you look after the site after launch?",
    answer:
      "Yes, if you want. A care plan covers hosting, security, checks and small changes each month, or I can help as and when you need it.",
  },
  {
    question: "Who owns the ad accounts?",
    answer: "You do. Ad spend goes straight from you to Meta or Google, and the accounts stay yours.",
  },
  {
    question: "Is it safe to put an AI agent in front of customers?",
    answer:
      "It can be, if it's built carefully: it answers only from content you approve, has clear limits, hands over to a person when it matters, and is tested before it goes live. There's no client AI work to show yet, so the examples are concepts.",
  },
  {
    question: "What's a free website review?",
    answer:
      faqs.find((f) => f.question === "What do I get from the free website review?")?.answer ??
      "Send me your website and I'll reply with three specific, practical improvements. No obligation.",
  },
];

export const SERVICES: Service[] = [
  {
    slug: "creative-direction",
    side: "creative",
    name: "Creative direction",
    short: "Portfolios, launch pages and a look that holds together.",
    headline: "A look that holds together.",
    intro:
      "For models, fashion brands, musicians and DJs: the profile, the portfolio and the launch pages that give your work somewhere to land, planned and made by me.",
    forWho: "Models, fashion and streetwear brands, musicians, DJs and small labels.",
    includes: [
      "Portfolio and comp-card websites",
      "Profile and personal-brand direction",
      "Launch, lookbook and release pages",
      "Campaign concepts and content direction",
      "Instagram set-up, grid and content plan",
    ],
    notes: [
      "I'll work with the photos you already have and tell you honestly what's worth adding.",
      "My first creative projects are at an introductory rate, with five places.",
    ],
    feature: "lanes",
    faq: [q("Do you shoot video as well as photos?"), q("Who owns the photos?"), q("How do payments work?")],
    ...(firstProjectsOffer.price && {
      price: {
        from: `First projects ${firstProjectsOffer.price}`,
        detail: `One introductory price for any of the three first projects below${places ? `, with ${placesWord} places` : ""}.`,
        fixed: true,
      },
    }),
  },
  {
    slug: "pr",
    side: "creative",
    name: "PR & press kits",
    short: "A press kit, the right contacts and pitches you approve.",
    headline: "Get in front of the right people.",
    intro: pressOffer.intro,
    forWho: pressOffer.whoFor,
    includes: pressOffer.included.map((i) => `${i.title}: ${i.text}`),
    notes: pressOffer.notIncluded,
    feature: "presskit",
    faq: [q("Will you get me press coverage or bookings?"), q("Are you my agent or manager?"), q("How quickly will I hear back?")],
    ...(pressOffer.price && {
      price: {
        from: `Press kit pack ${pressOffer.price}`,
        detail: "One fixed price for the press kit, the researched contact list and five pitch drafts.",
        fixed: true,
      },
    }),
  },
  {
    slug: "photography",
    side: "creative",
    name: "Photography & video",
    short: "Portraits, press photos, lookbooks and short video.",
    headline: "Photos and video that look like you.",
    intro:
      "Portraits, press and promo photos, lookbook imagery, behind-the-scenes and event content, shot and edited by me. For people building a name, and for local businesses that need real photos of their work.",
    forWho: "Models, artists, DJs, fashion brands and local businesses.",
    includes: [
      "Portrait and portfolio shoots",
      "Press and promo photos",
      "Lookbook and campaign imagery",
      "Behind-the-scenes and event content",
      "Short video for Reels, TikTok and launches",
    ],
    notes: [
      "No small fixed number: you get every good shot, edited.",
      "Once the shoot is paid for, we can both use the photos.",
      "Everyone photographed agrees in writing first, and anyone under 18 needs a parent or guardian to agree.",
      "I'm studying A level Photography alongside running JMB Social.",
    ],
    feature: "photos",
    faq: [
      q("How many edited photos do I get, and how soon?"),
      q("Who owns the photos?"),
      q("Where are you based, and do you travel?"),
    ],
  },
  {
    slug: "websites",
    side: "local",
    name: "Websites",
    short: "New sites and redesigns that people trust before they call.",
    headline: "A website people trust before they call.",
    intro:
      "New sites and redesigns for small businesses that are short on time: quick on a phone, clear about what you do, and easy to get in touch from.",
    forWho: "Trades, shops, workshops and new or small businesses.",
    includes: [
      "New business websites",
      "Redesigns of tired sites",
      "Landing pages for an offer or a campaign",
      "The words, written for you from your information",
      "Google Business Profile and reviews set-up",
      "Care after launch, if you want it",
    ],
    notes: ["You own the site and everything in it.", "No promises about leads or Google rankings."],
    feature: "sites",
    price: {
      from: `From ${priceOf("web", "Business website")}`,
      detail: `For a new business website. Redesigns from ${priceOf("web", "Website redesign")}, and care plans from ${priceOf("web", "Website care plan")} a month.`,
    },
    faq: [
      q("How long does a website take?"),
      q("Can you write the words for my website?"),
      q("Do I own the website?"),
      q("Do you look after the site after launch?"),
    ],
  },
  {
    slug: "content",
    side: "local",
    name: "Content & Reels",
    short: "Reels and posts planned, filmed, edited and published.",
    headline: "Reels that show the work.",
    intro:
      "Short-form video and posts planned, filmed, edited and published for you: real jobs, real people, explained plainly.",
    forWho: "Local businesses, and creative clients who want a steady feed.",
    includes: [
      "Reels and TikToks, filmed and edited",
      "A posting plan you can stick to",
      "Captions, covers and simple templates",
      "Account set-up and tidy-up",
      "Ongoing management of Instagram, TikTok and Facebook",
    ],
    notes: ["View counts are shown as the platform shows them, with the date. Views are views, not sales."],
    feature: "reels",
    faq: [q("Do you shoot video as well as photos?"), q("Can you take photos of my business too?")],
    price: {
      from: `From ${priceOf("social", "Social media management")} a month`,
      detail: "For running up to three social channels: the plan, the posts, scheduling and reporting.",
    },
  },
  {
    slug: "ads",
    side: "local",
    name: "Ads",
    short: "Facebook and Instagram ads, set up carefully. Taking first clients.",
    headline: "Ads, set up carefully.",
    intro:
      "Facebook and Instagram ads for local businesses and launches. I'm taking on my first ad clients, so I say that up front, set everything up carefully and report honestly on what the ads do.",
    forWho: "Local businesses with an offer, and creative launches.",
    includes: [
      "Campaign set-up and targeting",
      "Ad creative: images, short video and copy",
      "Tracking, so you can see what happens",
      "Plain monthly reports",
    ],
    notes: ["Ad spend is paid by you, straight to the platform.", "No promised results: you see what the ads actually do."],
    faq: [q("Have you run ads before?"), q("Who owns the ad accounts?")],
  },
  {
    slug: "apps-ai",
    side: "digital",
    name: "Apps & AI tools",
    short: "Built around one real problem, quoted per project.",
    headline: "Built around one real problem.",
    intro:
      "Apps, client portals, booking tools and AI agents, scoped around one problem in your business and quoted per project.",
    forWho: "Local businesses and creative clients alike.",
    includes: [
      "AI agents and practical automation",
      "Booking, enquiry and workflow tools",
      "Client portals",
      "Mobile and web apps",
    ],
    notes: ["The examples on the Work page are concepts, clearly labelled, until there's client work to show."],
    feature: "concepts",
    faq: [q("Is it safe to put an AI agent in front of customers?"), q("How do payments work?")],
  },
];

export const SIDES = [
  { id: "creative" as const, name: "Creative, PR & photography", path: "/creative" },
  { id: "local" as const, name: "Local business", path: "/local-business" },
  { id: "digital" as const, name: "Digital builds", path: "/services/apps-ai" },
];

// Names shown on the loading screen between pages.
export const PAGE_NAMES: Record<string, string> = {
  "": "Home",
  privacy: "Privacy",
  work: "Work",
  services: "What I do",
  creative: "Creative",
  "local-business": "Local business",
  about: "About",
  faq: "FAQ",
  contact: "Contact",
  ...Object.fromEntries(SERVICES.map((s) => [`services/${s.slug}`, s.name])),
};

export const ALL_FAQ_GROUPS: { title: string; items: FaqItem[] }[] = [
  { title: "Working with me", items: faqSets.general },
  { title: "Creative, PR & photography", items: faqSets.creative },
  {
    title: "Websites & local business",
    items: [
      ...faqSets.local,
      ...EXTRA_FAQS.filter((f) =>
        ["How long does a website take?", "Do I own the website?", "Can you work with my existing website?", "Do you look after the site after launch?", "Who owns the ad accounts?", "What's a free website review?"].includes(f.question),
      ),
    ],
  },
  { title: "Apps & AI", items: EXTRA_FAQS.filter((f) => f.question.startsWith("Is it safe")) },
];
