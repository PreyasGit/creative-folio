export interface Capability {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface EcosystemLink {
  label: string;
  title: string;
  description: string;
  href: string;
  urlDisplay: string;
  accent: "gold" | "terracotta" | "olive";
  gujaratiPrefix?: string;
}

export const siteConfig = {
  name: "Preyas Mistry",
  wordmark: "Preyas Mistry",
  location: "Surat, India",
  availability: "Available for freelance, remote & creative roles",
  email: "preyas.coffee@gmail.com",
  phone: "+91 9428145468",
  metaDescription:
    "Multidisciplinary creative portfolio of Preyas Mistry — creative strategy, writing, brand direction, social & digital campaigns, UI/UX design, video editing, and visual craft.",
  hero: {
    eyebrow: "Creative Strategist · Designer · Visual Storyteller",
    headline: "Thinking clearly.",
    headlineItalic: "Making things worth pausing for.",
    subcopy:
      "I think through the idea, write the story, design how it looks, and cut the video. From rough notes to finished work, I like making things that feel considered and actually stay with people.",
  },
  disciplines: [
    "Creative Strategy",
    "Creative Management",
    "Social & Content",
    "Graphic & UI Design",
    "Video",
    "Digital Illustration & Art",
  ],
  aboutLead:
    "Most projects split the thinker from the maker. I sit in the seam between both — able to question a brief, write the headline, plan the rollout, design the feed, cut the reel, and understand how the product actually ships.",
  aboutStory: [
    "Over the last couple of years, I have worked across software teams, AI products, a luxury photography studio, freelance brand workflows, and my own personal art gallery. On paper those look like separate lanes. In practice, they sharpen the same muscle: noticing what matters, stripping away noise, and giving an idea a form people actually feel.",
    "This site is the home for my entire creative practice — strategy decks, copywriting, brand direction, social systems, UI/UX, video editing, and visual studies. My engineering work and my personal art gallery live in their own rooms, linked below.",
  ],
  capabilities: [
    {
      number: "01",
      title: "Creative Strategy & Direction",
      summary:
        "Finding the sharpest angle before a single pixel or script gets touched. Audience insight, brand positioning, campaign concepts, and visual mood direction.",
      deliverables: [
        "Brand Research & Positioning",
        "Campaign Concepts",
        "Content Pillars",
        "Creative Briefs & Direction",
      ],
    },
    {
      number: "02",
      title: "Writing & Narrative",
      summary:
        "Copy that sounds like a sharp human speaking — not a template. From positioning lines and brand voice guides to reels scripts, carousels, and exhibition copy.",
      deliverables: [
        "Brand Voice & Messaging",
        "Headlines & Taglines",
        "Short-Form & Reel Scripts",
        "Editorial & UX Writing",
      ],
    },
    {
      number: "03",
      title: "Creative Ops & Management",
      summary:
        "Turning founder instincts and scattered references into calm, repeatable systems that keep designers, editors, and stakeholders moving in the same direction.",
      deliverables: [
        "Notion Content Pipelines",
        "Shoot & Post Planning",
        "Review & QA Checklists",
        "AI-Assisted Workflows",
      ],
    },
    {
      number: "04",
      title: "Design, Film & Visual Craft",
      summary:
        "Hands-on execution across identities, social ecosystems, interfaces, illustration, and color-graded video — so the strategy never gets lost in handoff.",
      deliverables: [
        "Brand & Social Graphics",
        "Figma UI/UX Prototypes",
        "DaVinci Resolve Editing",
        "Procreate Illustration",
      ],
    },
  ] satisfies Capability[],
  toolGroups: [
    {
      label: "Creative Suite",
      tools: ["Affinity", "Adobe Illustrator", "DaVinci Resolve", "Procreate", "Figma", "Canva"],
    },
    {
      label: "Strategy & Ops",
      tools: ["Notion", "Content Systems", "Audience Insights", "Editorial Planning", "Prompt Workflows"],
    },
    {
      label: "Bonus Technical Edge",
      tools: ["Next.js", "TypeScript", "Tailwind CSS", "LLM / RAG Workflows", "Vercel"],
    },
  ],
  ecosystem: [
    {
      label: "Art Gallery · In Progress",
      gujaratiPrefix: "કલાત્મક",
      title: "Mosaic",
      description:
        "A slow-walk digital gallery dedicated purely to my original paintings, studies, and drawings. Kept separate from client work so each piece gets room to breathe.",
      href: "https://kalatmak-mosaic.vercel.app",
      urlDisplay: "kalatmak-mosaic.vercel.app",
      accent: "terracotta",
    },
    {
      label: "Engineering & AI",
      title: "Software Portfolio",
      description:
        "My technical side — production Next.js platforms, multi-locale i18n architecture, LLM/RAG guardrails, Python agents, and full-stack experience.",
      href: "https://preyas-portfolio.vercel.app",
      urlDisplay: "preyas-portfolio.vercel.app",
      accent: "olive",
    },
    {
      label: "Static Archive",
      title: "Behance Profile",
      description:
        "Mirror of selected visual case studies and presentation layouts formatted for quick browsing on Behance.",
      href: "https://www.behance.net/preyasmistry",
      urlDisplay: "behance.net/preyasmistry",
      accent: "gold",
    },
  ] satisfies EcosystemLink[],
  socials: [
    { label: "Behance", href: "https://www.behance.net/preyasmistry" },
    { label: "Instagram", href: "https://www.instagram.com/preyas.coffee/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/preyas-mistry-1694ba259/" },
    { label: "GitHub", href: "https://github.com/PreyasGit" },
  ],
  experienceHighlights: [
    {
      period: "08/2025 – Present",
      role: "Freelance Digital Strategist & Designer",
      org: "Surat · Remote",
      note: "Social media strategy, brand identity, content systems, video editing in DaVinci Resolve, and creative workflow consulting.",
    },
    {
      period: "09/2026 – Present",
      role: "Software Engineer",
      org: "The Growlity, Surat",
      note: "Alongside AI & full-stack engineering, designing web interfaces and producing instructional videos across product teams.",
    },
    {
      period: "07/2026 – Present",
      role: "MBA in IT Management",
      org: "NMIMS CDOE",
      note: "Deepening business strategy, operations, and leadership thinking to complement hands-on creative and technical work.",
    },
    {
      period: "10/2023 – 02/2024",
      role: "UI/UX Designer — SSIP Hackathon Finalist",
      org: "Anand, Gujarat",
      note: "Led interface architecture and interactive Figma prototypes for a student placement Android application.",
    },
    {
      period: "Mar 2023",
      role: "Digital Artist",
      org: "Upwork",
      note: "Illustrated original customized artwork in Procreate for international clients, prepared and minted as NFTs.",
    },
  ],
};
