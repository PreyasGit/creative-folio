export type VisualCategory =
  | "Strategy & Social"
  | "Creative Direction"
  | "Design & UI"
  | "Video"
  | "Digital Art";

export interface VisualItem {
  id: string;
  index: string;
  title: string;
  gujaratiTitle?: string;
  category: VisualCategory;
  year: string;
  sourceLabel: string;
  tool: string;
  role: string;
  caption: string;
  href: string;
  external?: boolean;
  ctaLabel: string;
  image?: string;
  highlight?: string;
}

export const visualCategories: ("All" | VisualCategory)[] = [
  "All",
  "Strategy & Social",
  "Creative Direction",
  "Design & UI",
  "Video",
  "Digital Art",
];

export const visuals: VisualItem[] = [
  {
    id: "the-glimpse-strategy",
    index: "01",
    title: "The Glimpse — Social & Brand Presence",
    category: "Strategy & Social",
    year: "2026",
    sourceLabel: "Client Case Study",
    tool: "Affinity · Illustrator · Notion · Figma",
    role: "Strategy, Design & Feed Curation",
    caption:
      "End-to-end editorial repositioning for an award-winning wedding & corporate studio in Vadodara — balancing emotional ceremonies with sharp B2B work.",
    href: "/work/the-glimpse",
    ctaLabel: "Read case study",
    highlight: "82% non-follower views",
  },
  {
    id: "the-glimpse-reels",
    index: "02",
    title: "The Glimpse — Video & Audio Reel Direction",
    category: "Video",
    year: "2026",
    sourceLabel: "Live on Instagram",
    tool: "DaVinci Resolve · Audio & SFX",
    role: "Editing, Color Grade & Pacing",
    caption:
      "Dynamic Reels edited with atmospheric sound drops, warm filmic grading, and posting cadences timed to peak audience activity (Mon/Tue/Sat, 6–9 PM).",
    href: "https://www.instagram.com/theglimpse_/",
    external: true,
    ctaLabel: "Visit @theglimpse_",
    highlight: "13.1K views snapshot",
  },
  {
    id: "kalatmak-mosaic-gallery",
    index: "03",
    title: "Mosaic — Original Art Exhibition",
    gujaratiTitle: "કલાત્મક",
    category: "Digital Art",
    year: "2026",
    sourceLabel: "Live Art Gallery",
    tool: "Creative Direction · Procreate · Spatial UX",
    role: "Artist, Naming & Art Direction",
    caption:
      "My dedicated digital gallery housing original paintings, still lifes, portraits, and line studies — including Green on Red, Amber Gaze, Hands Held Close, Shadow Companion, and Between Stops.",
    href: "https://kalatmak-mosaic.vercel.app",
    external: true,
    ctaLabel: "Walk the gallery",
    highlight: "5 exhibited works",
  },
  {
    id: "kalatmak-mosaic-story",
    index: "04",
    title: "Mosaic — Concept & Projector Room",
    gujaratiTitle: "કલાત્મક",
    category: "Creative Direction",
    year: "2026",
    sourceLabel: "Project Breakdown",
    tool: "Copywriting · Spatial Web Direction",
    role: "Creative Direction & Writing",
    caption:
      "Behind the scenes of conceiving a bilingual Gujarati/English slow-walk gallery and turning its contact page into a dark plaster projection room.",
    href: "/work/kalatmak-mosaic",
    ctaLabel: "Read breakdown",
    highlight: "Daylight + Dark Room",
  },
  {
    id: "placement-android-app",
    index: "05",
    title: "Placement Android App — Mobile UI/UX",
    category: "Design & UI",
    year: "2024",
    sourceLabel: "SSIP Hackathon Finalist",
    tool: "Figma · Interactive Prototyping",
    role: "UI/UX Designer",
    caption:
      "Calm student-facing placement app interfaces replacing scattered spreadsheets and group-chat deadlines with clear eligibility cards and drive timelines.",
    href: "/work/placement-android-app",
    ctaLabel: "View project",
    highlight: "Hackathon Finalist",
  },
  {
    id: "behance-case-studies",
    index: "06",
    title: "Behance — Published Design Archive",
    category: "Strategy & Social",
    year: "2025–2026",
    sourceLabel: "External Archive",
    tool: "Affinity · Illustrator · Canva",
    role: "Design & Presentation Layouts",
    caption:
      "Static full-length presentation decks and visual case studies published for discovery on Behance.",
    href: "https://www.behance.net/preyasmistry",
    external: true,
    ctaLabel: "Open Behance",
    highlight: "behance.net/preyasmistry",
  },
  {
    id: "the-creative-engine",
    index: "07",
    title: "The Creative Engine — Ops & Brief System",
    category: "Creative Direction",
    year: "2026",
    sourceLabel: "System Study",
    tool: "Notion · Workflows · AI Assist",
    role: "Creative Management",
    caption:
      "A 5-stage pipeline turning raw founder notes into crisp briefs, copy sprints, crafted assets, and post-launch insights without killing creative spark.",
    href: "/work/the-creative-engine",
    ctaLabel: "Inspect system",
    highlight: "5 quality gates",
  },
  {
    id: "katha-roast-co",
    index: "08",
    title: "Katha Roast Co. — Brand & Campaign Study",
    category: "Strategy & Social",
    year: "2026",
    sourceLabel: "Concept Study",
    tool: "Positioning · Copywriting · Identity",
    role: "Brand Strategist & Writer",
    caption:
      "Placeholder concept study demonstrating category diagnosis, voice guide, copy bank, and a 30-day launch campaign structure.",
    href: "/work/katha-roast-co",
    ctaLabel: "Open study",
    highlight: "Self-initiated concept",
  },
  {
    id: "engineering-portfolio",
    index: "09",
    title: "AI & Full-Stack Software Portfolio",
    category: "Design & UI",
    year: "2026",
    sourceLabel: "Live Sister Site",
    tool: "Next.js · TypeScript · Python · RAG",
    role: "Design & Engineering",
    caption:
      "My technical portfolio featuring production web applications, 14-locale i18n systems, LLM/RAG tooling, and clean interface design.",
    href: "https://preyas-portfolio.vercel.app",
    external: true,
    ctaLabel: "Visit site",
    highlight: "preyas-portfolio.vercel.app",
  },
];
