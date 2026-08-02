export const BUSINESS = {
  name: "DM Web Solutions",
  tagline: "Helping Small Businesses Grow with Modern Websites",
  heroHeadline: "Professional Websites That Help Your Business Stand Out",
  heroSub: "Affordable, modern websites designed to attract customers and grow your business.",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@dmwebsolutions.com",
  emailHref: "mailto:hello@dmwebsolutions.com",
  location: "Proudly serving small businesses nationwide",
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "10:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
] as const;

export type IconName =
  | "palette"
  | "code"
  | "chart"
  | "sparkles"
  | "pen"
  | "wrench"
  | "target"
  | "clock"
  | "shield"
  | "rocket";

export interface Service {
  icon: IconName;
  title: string;
  blurb: string;
  includes: string[];
}

export const SERVICES: Service[] = [
  {
    icon: "palette",
    title: "Custom Website Design",
    blurb:
      "A website designed around your business, your customers, and your goals — never a cookie-cutter template.",
    includes: [
      "Custom layouts built around your brand",
      "Mobile-first, responsive design",
      "Conversion-focused structure",
      "Clean, modern visual style",
    ],
  },
  {
    icon: "code",
    title: "Responsive Development",
    blurb:
      "Fast, reliable code that looks and works beautifully on every device your customers use.",
    includes: [
      "Clean, lightweight, fast-loading code",
      "Flawless on desktop, tablet & phone",
      "Accessible for every visitor",
      "Search-engine friendly markup",
    ],
  },
  {
    icon: "chart",
    title: "Local SEO Setup",
    blurb:
      "Help local customers actually find you — in Google search results and on the map.",
    includes: [
      "On-page optimization",
      "Google Business Profile guidance",
      "Local keyword strategy",
      "Analytics & search console setup",
    ],
  },
  {
    icon: "sparkles",
    title: "Branding & Logo Design",
    blurb:
      "A polished, consistent brand identity that makes your business look established and trustworthy.",
    includes: [
      "Logo design & variations",
      "Color palette & typography",
      "Brand guidelines",
      "Social profile artwork",
    ],
  },
  {
    icon: "pen",
    title: "Content & Copywriting",
    blurb:
      "Clear, persuasive words that explain what you do and turn visitors into customers.",
    includes: [
      "Homepage & service page copy",
      "Product & service descriptions",
      "Blog setup & first posts",
      "Image selection & sourcing",
    ],
  },
  {
    icon: "wrench",
    title: "Maintenance & Support",
    blurb:
      "Keep your site secure, up to date, and running smoothly long after launch.",
    includes: [
      "Updates & automated backups",
      "Security monitoring",
      "Fast content edits when you need them",
      "Priority support from a real person",
    ],
  },
];

export interface Project {
  id: string;
  industry: string;
  name: string;
  description: string;
  features: string[];
  mockBg: string; // tailwind gradient classes for the mockup
  mockAccent: string; // tailwind accent classes
  mockDark: boolean; // use light text inside the mockup
}

export const PROJECTS: Project[] = [
  {
    id: "roofing",
    industry: "Roofing Company",
    name: "Summit Ridge Roofing",
    description:
      "A bold, trustworthy concept for a roofing contractor — clear services, instant quote request, and before/after project galleries.",
    features: ["Instant quote request form", "Service area pages", "Project gallery"],
    mockBg: "from-amber-500 via-orange-600 to-orange-800",
    mockAccent: "bg-amber-300",
    mockDark: true,
  },
  {
    id: "restaurant",
    industry: "Restaurant",
    name: "The Copper Spoon",
    description:
      "A warm, appetizing concept for a restaurant — menus, reservations, hours, and a gallery that makes hungry visitors book a table.",
    features: ["Online menu", "Reservation call-to-action", "Photo-led design"],
    mockBg: "from-rose-600 via-red-700 to-red-900",
    mockAccent: "bg-amber-300",
    mockDark: true,
  },
  {
    id: "cleaning",
    industry: "Cleaning Company",
    name: "Sparkle & Shine Cleaning Co.",
    description:
      "A fresh, friendly concept for a cleaning service — packaged service tiers, instant booking, and trust-building reviews.",
    features: ["Service packages", "Instant booking form", "Review highlights"],
    mockBg: "from-teal-400 via-teal-600 to-cyan-800",
    mockAccent: "bg-white",
    mockDark: true,
  },
  {
    id: "auto-detail",
    industry: "Auto Detail Shop",
    name: "Precision Auto Detail",
    description:
      "A sleek, high-contrast concept for an auto detail shop — premium pricing, gallery of results, and appointment scheduling.",
    features: ["Service menu & pricing", "Results gallery", "Appointment scheduler"],
    mockBg: "from-slate-600 via-slate-800 to-slate-950",
    mockAccent: "bg-red-500",
    mockDark: true,
  },
  {
    id: "barber",
    industry: "Barber Shop",
    name: "Kings & Co. Barber Lounge",
    description:
      "A sharp, masculine concept for a barber lounge — online booking, team spotlight, and a bold black-and-gold identity.",
    features: ["Online booking", "Stylist profiles", "Bold brand identity"],
    mockBg: "from-zinc-700 via-zinc-900 to-black",
    mockAccent: "bg-amber-400",
    mockDark: true,
  },
  {
    id: "real-estate",
    industry: "Real Estate",
    name: "Harborview Realty Group",
    description:
      "A polished, trustworthy concept for a real estate team — featured listings, agent profiles, and lead capture done right.",
    features: ["Featured listings", "Agent profiles", "Lead capture forms"],
    mockBg: "from-navy-500 via-navy-700 to-navy-950",
    mockAccent: "bg-emerald-400",
    mockDark: true,
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "DM Web Solutions made the whole process painless. Our new site looks professional, and customers actually find us online now.",
    name: "Sarah M.",
    role: "Small Business Owner",
  },
  {
    quote:
      "Fast, communicative, and the design they delivered was exactly what we envisioned — just better than we imagined.",
    name: "James R.",
    role: "Local Business Owner",
  },
  {
    quote:
      "We finally have a website we're proud to share with customers. Worth every penny — I'd recommend them to any small business.",
    name: "Alicia T.",
    role: "Service Business Owner",
  },
];

export interface PricingTier {
  name: string;
  tagline: string;
  features: string[];
  featured?: boolean;
  note: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Launch",
    tagline: "For new businesses that need a professional online presence — fast.",
    note: "Starting projects",
    features: [
      "1–5 custom pages",
      "Mobile-first responsive design",
      "Contact form & Google Maps",
      "Basic on-page SEO",
      "Launch in about 2 weeks",
      "30 days of post-launch support",
    ],
  },
  {
    name: "Growth",
    tagline: "For established businesses ready to attract more customers online.",
    note: "Most popular",
    featured: true,
    features: [
      "Everything in Launch",
      "Up to 10 custom pages",
      "Copywriting & content polish",
      "Advanced local SEO setup",
      "Blog setup",
      "Priority support",
    ],
  },
  {
    name: "Custom",
    tagline: "For businesses with bigger goals and unique requirements.",
    note: "Let's talk",
    features: [
      "Everything in Growth",
      "Fully custom design & development",
      "E-commerce or booking integration",
      "Branding & logo design",
      "Ongoing maintenance & support",
      "Dedicated project manager",
    ],
  },
];

export const FAQS = [
  {
    q: "How much does a website cost?",
    a: "Every project is different, so we quote each one individually after a free consultation. Tell us what you need and we'll send a clear, fixed quote — no hidden fees, no surprises.",
  },
  {
    q: "How long will my project take?",
    a: "Most sites launch within 2–3 weeks of design approval, depending on scope. We'll give you a timeline up front and stick to it.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Just your goals, a little about your business, and any photos or content you already have. We can help create the rest — including copy and imagery.",
  },
  {
    q: "Will my website work on phones and tablets?",
    a: "Yes. Every site we build is mobile-first and tested across devices. Most of your customers will visit from a phone — your site will look great there.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Absolutely. Every project includes post-launch support, and we offer ongoing maintenance plans so your site stays fast, secure, and up to date.",
  },
  {
    q: "Can you build e-commerce or booking systems?",
    a: "Yes — online stores, appointment booking, and other custom features are part of our Custom tier. We'll recommend the right solution during your consultation.",
  },
] as const;

export const INDUSTRIES = [
  "Roofing",
  "Restaurants",
  "Cleaning",
  "Auto Detail",
  "Barber Shops",
  "Real Estate",
] as const;

export const SOCIALS = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "X (Twitter)", href: "#" },
] as const;
