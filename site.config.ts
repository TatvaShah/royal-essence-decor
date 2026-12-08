import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Royal Essence Decor",
  tagline: "Wedding and event decor for jago, mehndi and engagement stages, with welcome signs and floor wraps, in Brampton and the GTA.",
  category: "Wedding and event decor",
  schemaType: "LocalBusiness",
  area: "Brampton, ON",
  siteUrl: "https://royal-essence-decor-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#b8964f" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Wedding and event decor in the GTA",
    headline: "Jago, mehndi and engagement decor",
    subhead: "Royal Essence Decor creates wedding and event decor in Brampton, Toronto and across the GTA: jago decor, mehndi and engagement setups, soft draping, welcome signs and floor wraps. Booking now for 2026 and 2027. DM us for bookings and inquiries.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/royalessencedecor" },
    images: [
      { src: "/images/post-1.jpg", alt: "A colourful jago stage with pink draping and patterned rugs by Royal Essence Decor", width: 720, height: 1280 },
      { src: "/images/post-8.jpg", alt: "A bright pink and purple mehndi style stage with a colourful rug by Royal Essence Decor", width: 640, height: 1136 },
      { src: "/images/post-6.jpg", alt: "A white arched jharokha style backdrop with a vintage sofa and florals by Royal Essence Decor", width: 640, height: 1136 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Jago decor for your big night",
    "Engagement and mehndi setups",
    "Welcome signs and floor wraps",
    "Booking now for 2026 and 2027",
  ],

  about: {
    title: "Welcome to Royal Essence Decor",
    body: [
      "Royal Essence Decor creates wedding and event decor in Brampton, Toronto and across the GTA. From welcome signs to decor and floor wraps, we are your one stop shop for all your event decor needs.",
      "Recent work includes colourful jago nights full of personality, a regal engagement setup, a mehndi stage worth saving for inspiration, and timeless wedding decor with soft draping. 2027 bookings are now open. DM us to bring your wedding vision to life.",
    ],
    image: { src: "/images/post-6.jpg", alt: "A white arched jharokha style backdrop with a vintage sofa and florals by Royal Essence Decor", width: 640, height: 1136 },
  },

  menu: {
    label: "Services",
    title: "Decor for every celebration",
    variant: "list",
    showPrices: false,
    priceNote: "DM us for bookings and inquiries. Booking now for 2026 and 2027.",
    groups: [
      {
        title: "Events",
        items: [
          { name: "Jago decor", description: "Jago decor for your big night, from colourful and dramatic to bright and playful." },
          { name: "Engagement setups", description: "Regal engagement setups with elegant seating and draping." },
          { name: "Mehndi decor", description: "Mehndi stages that blend colour, pattern and elegant details." },
          { name: "Wedding decor", description: "Timeless details, soft draping and effortless elegance." },
        ],
      },
      {
        title: "Details",
        items: [
          { name: "Welcome signs", description: "Welcome signs for your entrance." },
          { name: "Floor wraps", description: "Floor wraps to complete your setup." },
        ],
      },
    ],
    footnote: "Brampton, Toronto and the GTA. Booking now for 2026 and 2027.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A colourful jago stage with pink draping and patterned rugs by Royal Essence Decor", caption: "Jago decor", href: "https://www.instagram.com/p/DgiyRHLy5jD/" },
      { src: "/images/post-8.jpg", width: 640, height: 1136, alt: "A bright pink and purple mehndi style stage with a colourful rug by Royal Essence Decor", caption: "A colourful mehndi stage", href: "https://www.instagram.com/p/DfVlOG-JH1V/" },
      { src: "/images/post-6.jpg", width: 640, height: 1136, alt: "A white arched jharokha style backdrop with a vintage sofa and florals by Royal Essence Decor", caption: "An arched wedding backdrop", href: "https://www.instagram.com/p/DflJxpsTGab/" },
      { src: "/images/post-2.jpg", width: 1320, height: 2347, alt: "A draped lounge setup in soft beige with florals by Royal Essence Decor", caption: "A regal engagement setup", href: "https://www.instagram.com/p/DggXeQhT86e/" },
      { src: "/images/post-12.jpg", width: 640, height: 1136, alt: "A colourful jago sofa setup with rainbow drapes and paper flowers by Royal Essence Decor", caption: "A colourful jago setup", href: "https://www.instagram.com/p/DefXAA8TTfD/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "A soft lounge setup with draping and a pink sofa by Royal Essence Decor", caption: "A soft pink setup", href: "https://www.instagram.com/p/DfszYBiTlxv/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "royalessencedecor",
    embeds: ["https://www.instagram.com/p/DgiyRHLy5jD/", "https://www.instagram.com/p/DfVlOG-JH1V/", "https://www.instagram.com/p/DflJxpsTGab/"],
  },

  order: {
    label: "How to book",
    title: "Book your decor",
    intro: "Looking for decor for any event? Contact us today. DM us for bookings and inquiries. Booking now for 2026 and 2027. Brampton, Toronto and the GTA.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Royal Essence Decor! I would like to inquire about decor.\nEvent type:\nDate:\nCity:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/royalessencedecor" },
    ],
    note: "Brampton, Toronto and the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM us on Instagram for bookings and inquiries." },
    { q: "Where do you work?", a: "Brampton, Toronto and across the GTA." },
    { q: "What events do you decorate?", a: "Jago, mehndi, engagement and wedding decor, plus welcome signs and floor wraps." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/royalessencedecor/" },
    ],
  },

  seo: {
    title: "Royal Essence Decor | Wedding and event decor in Brampton",
    description: "Brampton wedding and event decor for jago, mehndi and engagement stages, with soft draping, welcome signs and floor wraps. Serving Toronto and the GTA. DM to book.",
    keywords: ["Royal Essence Decor", "jago decor Brampton", "mehndi decor GTA", "engagement decor Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
