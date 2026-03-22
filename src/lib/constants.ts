export const BUSINESS = {
  name: "Shmix Carpentry & Renovations",
  owner: "Mohamed Chmait",
  phone: "0400 519 277",
  email: "Shmixnco@gmail.com",
  services: [
    "Structural Carpentry",
    "Steel Beams Installation",
    "Internal Carpentry",
    "Doors, Decks & Pergolas",
  ],
  tagline: "Built to last. Crafted with care.",
  description: "Sydney-based carpentry and renovation specialists. Structural work, steel beams, internal fit-outs, decks and pergolas.",
  address: {
    locality: "Sydney",
    region: "NSW",
    country: "AU",
  },
  url: "https://shmixcarpentry.com.au",
  social: {
    facebook: "https://facebook.com/shmixcarpentry",
  },
} as const;

export const SERVICES = [
  {
    slug: "structural-carpentry",
    name: "Structural Carpentry",
    shortDescription: "Load-bearing frames, wall removal, and structural repairs done right.",
    description: "From wall removal to new room framing, our structural carpentry work forms the backbone of any renovation. We handle load calculations, council compliance, and flawless execution.",
    icon: "Wall",
  },
  {
    slug: "steel-beams-installation",
    name: "Steel Beams Installation",
    shortDescription: "Open up your space with professional steel beam installation.",
    description: "Transform your home by removing walls and installing structural steel beams. We coordinate with engineers, manage approvals, and deliver clean, safe results.",
    icon: "Wrench",
  },
  {
    slug: "internal-carpentry",
    name: "Internal Carpentry",
    shortDescription: "Custom joinery, built-ins, and precision internal fit-outs.",
    description: "High-quality internal carpentry including custom wardrobes, built-in cabinetry, skirting boards, door frames, and feature walls — finished to perfection.",
    icon: "House",
  },
  {
    slug: "doors-decks-pergolas",
    name: "Doors, Decks & Pergolas",
    shortDescription: "Extend your living space with expert outdoor carpentry.",
    description: "Custom timber decks, pergolas, and door installations that blend seamlessly with your home. Built to handle Australian conditions and enhance your outdoor living.",
    icon: "TreeEvergreen",
  },
] as const;

export const FAQS = [
  {
    question: "What areas of Sydney do you service?",
    answer: "We service all of Sydney and surrounding areas. Contact us to confirm availability for your specific location.",
  },
  {
    question: "Do you provide free quotes?",
    answer: "Yes — all quotes are completely free. Call or email us and we'll arrange a time to assess your project on-site.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Absolutely. Shmix Carpentry & Renovations is fully licensed and insured, meeting all NSW building and carpentry requirements.",
  },
  {
    question: "How long does a typical renovation take?",
    answer: "It depends on the scope. A structural beam installation typically takes 1–3 days. A full internal renovation can take 2–6 weeks. We'll give you a realistic timeline upfront.",
  },
  {
    question: "Can you work with an architect or designer's plans?",
    answer: "Yes, we regularly collaborate with architects, designers, and structural engineers to bring plans to life exactly as specified.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SITE_URL = "https://shmixcarpentry.com.au";
