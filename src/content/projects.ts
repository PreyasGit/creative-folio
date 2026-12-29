export type ProjectCategory =
  | "Strategy & Social"
  | "Branding & Design"
  | "Creative Direction"
  | "Digital & UI"
  | "Video & Motion";

export type ProjectBadge =
  | "Client Case Study"
  | "Living Project"
  | "Concept Study"
  | "System Study"
  | "Hackathon Finalist";

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ResearchTriad {
  label: string;
  text: string;
}

export interface CopySample {
  type: string;
  line: string;
  note: string;
}

export interface PipelineStage {
  step: string;
  title: string;
  owner: string;
  output: string;
  check: string;
}

export interface CaseChapter {
  number: string;
  eyebrow: string;
  title: string;
  theme: "light" | "dark" | "cream";
  paragraphs: string[];
  bullets?: string[];
  triad?: ResearchTriad[];
  metrics?: MetricItem[];
  palette?: { name: string; hex: string }[];
  copyBank?: CopySample[];
  pipeline?: PipelineStage[];
  toolbar?: { group: string; items: { name: string; role: string }[] }[];
  callout?: { label: string; quote: string };
  plateKind?:
    | "glimpse-phone"
    | "glimpse-grid"
    | "glimpse-insights"
    | "mosaic-wall"
    | "mosaic-projector"
    | "katha-identity"
    | "katha-campaign"
    | "engine-board"
    | "placement-flows";
  plateCaption?: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  gujaratiTitle?: string;
  subtitle: string;
  badge: ProjectBadge;
  year: string;
  client: string;
  role: string;
  categories: ProjectCategory[];
  summary: string;
  coverKind: "glimpse" | "mosaic" | "katha" | "engine" | "placement";
  coverImage?: string;
  externalUrl?: string;
  externalLabel?: string;
  accent: "gold" | "terracotta" | "olive";
  featured: boolean;
  deliverables: string[];
  tools: string[];
  headlineMetric?: { value: string; label: string };
  chapters: CaseChapter[];
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Strategy & Social",
  "Branding & Design",
  "Creative Direction",
  "Digital & UI",
  "Video & Motion",
];

export const projects: Project[] = [
  {
    slug: "the-glimpse",
    index: "01",
    title: "The Glimpse",
    subtitle: "Turning a wedding & corporate studio's Instagram into an editorial showcase",
    badge: "Client Case Study",
    year: "2026",
    client: "The Glimpse · Vadodara",
    role: "Digital Strategy, Social Direction, Design & Video Editing",
    categories: ["Strategy & Social", "Branding & Design", "Video & Motion"],
    summary:
      "End-to-end digital presence for an award-winning photography and cinematography studio — aligning their online feed with the cinematic caliber of their weddings, corporate events, and commercial shoots.",
    coverKind: "glimpse",
    externalUrl: "https://www.instagram.com/theglimpse_/",
    externalLabel: "View @theglimpse_",
    accent: "gold",
    featured: true,
    deliverables: [
      "Social Media Strategy",
      "Content Planning",
      "Brand Research",
      "Graphic Design",
      "Video & Audio Editing",
      "Feed Curation",
    ],
    tools: ["Affinity", "Adobe Illustrator", "DaVinci Resolve", "Notion", "Canva", "Figma"],
    headlineMetric: { value: "82%", label: "Views from non-followers" },
    chapters: [
      {
        number: "01",
        eyebrow: "the prelude",
        title: "Premium studio work deserved an equally composed feed.",
        theme: "dark",
        paragraphs: [
          "The Glimpse is a Winner of the Users Choice Awards 2023 (@wedmegood), specializing in high-end weddings, corporate events, and commercial product shoots out of Vadodara, Gujarat. Their real-world craft was unmistakable — yet their digital presence needed to hold the same emotional warmth and editorial restraint.",
          "Working directly with the founders, I took ownership of the studio's social presence: not just posting on schedule, but shaping the strategy, designing carousels and typography systems, editing dynamic Reels with SFX pacing, and curating how every frame met the next.",
        ],
        callout: {
          label: "Core Tension",
          quote:
            "How do you showcase emotional, high-energy Indian weddings alongside sharp B2B corporate work without letting the grid feel split in two?",
        },
        plateKind: "glimpse-phone",
        plateCaption:
          "Profile architecture & curated top-row cadence — drop real screenshots into public/images/the-glimpse/ to replace this frame.",
      },
      {
        number: "02",
        eyebrow: "the aesthetic & toolbar",
        title: "Four clear goals and two deliberately separated suites.",
        theme: "light",
        paragraphs: [
          "Before touching a template, we aligned on four business-facing goals so creative choices could be judged against something concrete rather than personal preference.",
        ],
        bullets: [
          "Maintain a high-end, premium brand image consistently across every platform.",
          "Increase organic engagement and overall profile reach beyond existing followers.",
          "Highlight versatility between emotional wedding cinematography and sharp corporate visuals.",
          "Drive direct booking inquiries ahead of upcoming wedding seasons.",
        ],
        toolbar: [
          {
            group: "The Creative Suite",
            items: [
              { name: "Affinity", role: "Premium layout & carousel design" },
              { name: "Adobe Illustrator", role: "Custom vector assets & typography" },
              { name: "DaVinci Resolve", role: "Cinematic edits, SFX sync & color grading" },
            ],
          },
          {
            group: "The Strategy Suite",
            items: [
              { name: "Notion", role: "Content calendars & task tracking" },
              { name: "Canva", role: "Rapid story & social templates" },
              { name: "Figma", role: "Feed curation & visual grid mockups" },
            ],
          },
        ],
        plateKind: "glimpse-grid",
        plateCaption:
          "Visual rhythm balancing warm royal ceremonies, monochrome candids, and high-contrast frames across a 3×3 grid.",
      },
      {
        number: "03",
        eyebrow: "the narrative",
        title: "Researching the image, the audience, and the feeling worth holding.",
        theme: "cream",
        paragraphs: [
          "Instead of chasing generic wedding reel trends, the brand direction anchored around timeless editorial framing — letting raw documentary moments sit inside a restrained, filmic color palette.",
        ],
        triad: [
          {
            label: "Image",
            text: "Strong, cinematic, timeless, emotional, and authentic. A deliberate balance between raw documentary moments and high-end editorial framing.",
          },
          {
            label: "Target",
            text: "High-net-worth couples seeking luxury wedding cinematography, alongside professional B2B clients requiring sharp corporate and product visuals.",
          },
          {
            label: "Values",
            text: "Uncompromising cinematic quality, freezing genuine fleeting moments, and delivering premium aesthetic storytelling without artificial gloss.",
          },
        ],
        palette: [
          { name: "Obsidian Ink", hex: "#141413" },
          { name: "Antique Brass", hex: "#C9A42F" },
          { name: "Warm Ash", hex: "#B4B4AC" },
          { name: "Espresso Shadow", hex: "#2A2420" },
        ],
      },
      {
        number: "04",
        eyebrow: "the impact",
        title: "Timed around real follower behavior, not guesswork.",
        theme: "dark",
        paragraphs: [
          "We paired thoughtful content mixes (weddings, behind-the-scenes, and commercial shoots) with audio-synced transitions and scheduled publishing windows anchored to peak audience activity: Mondays, Tuesdays, and Saturdays between 6–9 PM.",
          "Across the February 21 – March 22 insights window, organic discovery carried the majority of views — proving the editorial repositioning spoke to fresh audiences, not just existing followers.",
        ],
        metrics: [
          { value: "13.1K", label: "Views (Feb 21 – Mar 22)", detail: "Professional dashboard snapshot" },
          { value: "+9%", label: "Reel & post view growth", detail: "Compared to the previous month" },
          { value: "82%", label: "Views from non-followers", detail: "+12% expansion in reach vs. Jan" },
          { value: "1.1K", label: "Followers", detail: "12 direct message contacts · 155 interactions" },
        ],
        plateKind: "glimpse-insights",
        plateCaption:
          "Summary of real Instagram Professional Dashboard metrics from the case study period (14K Reels & post views · 82% non-followers).",
      },
    ],
  },
  {
    slug: "kalatmak-mosaic",
    index: "02",
    title: "Mosaic",
    gujaratiTitle: "કલાત્મક",
    subtitle: "Conceiving, naming, and writing a bilingual digital gallery built to slow people down",
    badge: "Living Project",
    year: "2026 — Ongoing",
    client: "Self-Initiated · Personal Gallery",
    role: "Creative Direction, Brand Naming, Writing & Spatial UX",
    categories: ["Creative Direction", "Branding & Design", "Digital & UI"],
    summary:
      "Most online art sites act like infinite shopping feeds. કલાત્મક Mosaic was conceived as the opposite — a quiet plaster room pairing Gujarati heritage with restrained editorial pacing.",
    coverKind: "mosaic",
    externalUrl: "https://kalatmak-mosaic.vercel.app",
    externalLabel: "Walk the gallery",
    accent: "terracotta",
    featured: true,
    deliverables: [
      "Naming & Bilingual Identity",
      "Exhibition Copywriting",
      "Spatial Web Direction",
      "Atmospheric UI Design",
      "Series Curation",
    ],
    tools: ["Creative Direction", "Copywriting", "Figma", "Procreate", "Next.js"],
    headlineMetric: { value: "2 Rooms", label: "Warm daylight wall & dark projector inquiry" },
    chapters: [
      {
        number: "01",
        eyebrow: "the premise",
        title: "Why show artwork like an online store when you can build a room?",
        theme: "cream",
        paragraphs: [
          "I wanted a separate, unhurried place for my original paintings and studies — away from resumes, metrics, and client pitches. Instead of calling it 'Preyas Art Portfolio', the project needed its own quiet identity rooted in where I come from.",
          "Pairing the Gujarati word કલાત્મક (artistic / crafted with artistry) with the English word Mosaic reframes individual pieces — a still life, an eye study, a loose car sketch — as fragments that form meaning together over time.",
        ],
        callout: {
          label: "Guiding Line from /origin",
          quote:
            "This space invites you to walk slowly through art, pausing before each work as you would in a gallery. Meaning unfolds in the time you give it.",
        },
        plateKind: "mosaic-wall",
        plateCaption:
          "Horizontal gallery walk concept featuring warm plaster light, matted frames, and museum-style wall plaques.",
      },
      {
        number: "02",
        eyebrow: "the writing & curation",
        title: "Museum wall labels written in plain, observant language.",
        theme: "light",
        paragraphs: [
          "Art websites often collapse into pretentious jargon. Every plaque in કલાત્મક Mosaic was written to stay grounded in what the eye notices first — colour, light, pause, and gesture — leaving room for the viewer to finish the thought.",
        ],
        copyBank: [
          {
            type: "Collection 01 · Green on Red",
            line: "Green fruit catches the light inside a pale dish, set against a field of vivid red.",
            note: "Observational, tactile — zero adjectives wasted on explaining how to feel.",
          },
          {
            type: "Collection 01 · Amber Gaze",
            line: "Small reflections sharpen an amber iris as the soft edges of the eye dissolve into grey-green.",
            note: "Follows the viewer's eye from focal highlight outward to atmosphere.",
          },
          {
            type: "Selected Works · Between Stops",
            line: "Light pencil lines frame a quiet pause inside a car, with the steering wheel and window enclosing the seated figure.",
            note: "Turns a quick sketch into a recognizable emotional moment.",
          },
        ],
      },
      {
        number: "03",
        eyebrow: "the contrast room",
        title: "Turning a boring contact page into a dark plaster projection.",
        theme: "dark",
        paragraphs: [
          "On the live site, navigating to /inquire dims the warm daylight plaster into a dark matte room (#111310). Soft projected light washes across textured plaster while subtle dust motes drift across a canvas layer.",
          "Instead of a cold 'Submit Form' button, the copy asks a single human question: 'A work stayed with you? Tell me about it.' And a quiet link points back to my engineering site as simply 'my another side'.",
        ],
        plateKind: "mosaic-projector",
        plateCaption:
          "Contrast between the daylight exhibition wall (#F5F0E8) and the nocturnal inquiry room (#111310).",
        palette: [
          { name: "Gallery Plaster", hex: "#F5F0E8" },
          { name: "Room Ink", hex: "#393A32" },
          { name: "Muted Olive", hex: "#687055" },
          { name: "Terracotta Hover", hex: "#9A563A" },
          { name: "Projector Dark", hex: "#111310" },
        ],
      },
    ],
  },
  {
    slug: "katha-roast-co",
    index: "03",
    title: "Katha Roast Co.",
    subtitle: "Full-stack brand strategy, voice, copywriting & launch campaign for an Indian specialty coffee concept",
    badge: "Concept Study",
    year: "2026",
    client: "Self-Initiated Concept Brief",
    role: "Brand Strategist, Copywriter & Creative Director",
    categories: ["Strategy & Social", "Branding & Design", "Creative Direction"],
    summary:
      "A spec strategy study built to demonstrate end-to-end brand thinking: spotting category sameness, framing a sharper cultural tension, writing a memorable voice guide, and designing a 30-day launch rollout.",
    coverKind: "katha",
    accent: "terracotta",
    featured: true,
    deliverables: [
      "Category Audit & Insight",
      "Brand Positioning",
      "Voice Guide & Copy Bank",
      "Packaging & Social Direction",
      "30-Day Launch Campaign",
    ],
    tools: ["Strategy Frameworks", "Copywriting", "Figma", "Affinity", "Notion"],
    headlineMetric: { value: "Concept", label: "Self-initiated strategy & copywriting study" },
    chapters: [
      {
        number: "01",
        eyebrow: "the diagnosis",
        title: "Every new coffee brand sounds like either a chemistry lab or a luxury perfume.",
        theme: "light",
        paragraphs: [
          "Walk through any city cafe feed today and the script repeats itself: minimalist white pouches, tasting-note poetry nobody remembers, and sterile flat-lays. Meanwhile, the way coffee actually enters life in India is warm, unhurried, and social — it is what sits between two people during a real conversation.",
          "Katha (meaning 'story') flips the positioning from technical origin boasting to the conversations worth sitting still for.",
        ],
        triad: [
          {
            label: "Category Cliché",
            text: "Cold Scandinavian minimalism, altitude decimals on the front label, and aspirational hustle copy ('Fuel your grind').",
          },
          {
            label: "Human Truth",
            text: "People rarely remember the roast curve of a great cup — they remember who was across the table and what got said.",
          },
          {
            label: "Positioning Territory",
            text: "Specialty-grade beans roasted for slow mornings, long conversations, and small rituals worth keeping.",
          },
        ],
        callout: {
          label: "Big Creative Idea",
          quote: "Roast for the second cup — the one nobody rushes.",
        },
      },
      {
        number: "02",
        eyebrow: "the voice & copy bank",
        title: "Warm, observant, lightly wry — never shouting for attention.",
        theme: "cream",
        paragraphs: [
          "A strategy only works when you can actually hear it. Below is the launch copy system written to carry across bags, cafe windows, packaging inserts, and short-form video hooks.",
        ],
        copyBank: [
          {
            type: "Manifesto / Web Hero",
            line: "Not fuel for a faster morning. Excuse for a slower one.",
            note: "Contrasts directly against productivity-obsessed coffee messaging.",
          },
          {
            type: "Roast Bag — Morning Filter",
            line: "Chikmagalur light roast. Best paired with an unanswered Slack message.",
            note: "Gives the product personality without sacrificing craft credibility.",
          },
          {
            type: "Reel Hook (0–3 sec)",
            line: "Nobody falls in love with a coffee brand at 8:02 AM in traffic.",
            note: "Pattern-interrupt opening built to drive watch-through before the slow pour cut.",
          },
          {
            type: "OOH / Print Poster",
            line: "Come for the beans. Stay until the table stops checking phones.",
            note: "Simple two-beat rhythm that reads in under two seconds from across a street.",
          },
        ],
        plateKind: "katha-identity",
        plateCaption:
          "Spec identity system exploring warm archival paper labels, terracotta ink, and numbered story cards inside each bag.",
        palette: [
          { name: "Parchment", hex: "#F4ECE0" },
          { name: "Roast Bark", hex: "#28211C" },
          { name: "Terracotta Clay", hex: "#9E4B35" },
          { name: "Cardamom Olive", hex: "#5A6347" },
        ],
      },
      {
        number: "03",
        eyebrow: "the rollout & measurement",
        title: "A disciplined 30-day launch built around three repeatable pillars.",
        theme: "dark",
        paragraphs: [
          "Rather than posting random latte art, the launch calendar assigns every piece of content to one clear job: Earn Attention, Build Taste, or Invite Ritual.",
        ],
        bullets: [
          "Pillar 1 — 'Overheard at 9 AM' (40%): 20-second ambient Reels graded warm in DaVinci Resolve with single-line subtitle stories and crisp pouring foley.",
          "Pillar 2 — 'Inside the Bag' (35%): Calm editorial carousels teaching grind, water, and bloom basics in plain English — zero snobbery.",
          "Pillar 3 — 'Table Notes' (25%): Printed postcard tucked into every first order inviting buyers to share one line from their best conversation that week.",
        ],
        metrics: [
          { value: "Save Rate", label: "Primary educational KPI", detail: "Measures real utility of 'Inside the Bag' carousels" },
          { value: "3s Hold", label: "Reel hook diagnostic", detail: "Validates opening copy tension & edit pacing" },
          { value: "Repeat %", label: "90-day cohort goal", detail: "Proves ritual beats one-off launch discounts" },
        ],
        plateKind: "katha-campaign",
        plateCaption:
          "Launch channel matrix connecting packaging inserts, short-form video hooks, and retention touchpoints.",
      },
    ],
  },
  {
    slug: "the-creative-engine",
    index: "04",
    title: "The Creative Engine",
    subtitle: "An operating system for creative managers turning messy ideas into shipped campaigns",
    badge: "System Study",
    year: "2026",
    client: "Operational Framework · Anonymized",
    role: "Creative Management, Workflow Design & AI Tooling",
    categories: ["Strategy & Social", "Creative Direction", "Digital & UI"],
    summary:
      "Great ideas die inside scattered WhatsApp chats, vague briefs, and last-minute feedback loops. This system study maps the calm 5-stage Notion & AI-assisted workflow I use to manage creative output end-to-end.",
    coverKind: "engine",
    accent: "olive",
    featured: true,
    deliverables: [
      "1-Page Creative Brief",
      "5-Stage Notion Pipeline",
      "Feedback & QA Rubric",
      "AI-Assisted Research Loop",
      "Asset Handoff Standards",
    ],
    tools: ["Notion", "Figma", "DaVinci Resolve", "Prompt Workflows", "Editorial Checklists"],
    headlineMetric: { value: "5 Stages", label: "From raw founder voice note to shipped asset" },
    chapters: [
      {
        number: "01",
        eyebrow: "the problem",
        title: "Creative teams rarely lack talent. They lack clarity before execution starts.",
        theme: "light",
        paragraphs: [
          "Across freelance retainers, studio shoots, and cross-functional software teams, the same bottleneck appears again and again: work begins before anyone agrees on who it is for, what single feeling it should leave behind, or how it will be judged.",
          "The Creative Engine is my lightweight operating framework — structured enough to prevent chaos, light enough that writers, designers, and editors still feel room to surprise you.",
        ],
        bullets: [
          "Eliminates 'I'll know it when I see it' revision spirals by locking references and non-goals upfront.",
          "Keeps AI in its proper seat — speeding up research synthesis, angle variations, and repurposing, while humans own taste and final copy.",
          "Creates one clean source of truth for founders, strategists, designers, and editors.",
        ],
      },
      {
        number: "02",
        eyebrow: "the pipeline",
        title: "Five gates every campaign or reel passes through.",
        theme: "cream",
        paragraphs: [
          "Each stage has one clear owner, one tangible artifact, and one simple exit test before it moves forward.",
        ],
        pipeline: [
          {
            step: "01",
            title: "Capture & Diagnose",
            owner: "Strategist",
            output: "Raw Idea Note + Audience Tension",
            check: "Can we state the single problem in under 20 words?",
          },
          {
            step: "02",
            title: "The 1-Page Brief",
            owner: "Creative Lead",
            output: "Goal, Single Message, Tone, References, Non-Goals",
            check: "Would a designer understand the assignment without a call?",
          },
          {
            step: "03",
            title: "Angle & Copy Sprint",
            owner: "Writer + AI Assist",
            output: "3 Distinct Hooks + Script / Carousel Outline",
            check: "Does at least one option feel slightly braver than the safe default?",
          },
          {
            step: "04",
            title: "Craft & Production",
            owner: "Designer / Editor",
            output: "Figma Draft / Affinity Layout / DaVinci Cut",
            check: "Hierarchy readable on mobile in 2 seconds? Audio leveled?",
          },
          {
            step: "05",
            title: "Ship, Tag & Learn",
            owner: "Creative Manager",
            output: "Published Asset + 14-Day Insight Note",
            check: "What surprised us — and which pattern earns a repeat next month?",
          },
        ],
        plateKind: "engine-board",
        plateCaption:
          "Visual architecture of the five-stage creative workflow showing ownership handoffs and quality gates.",
      },
      {
        number: "03",
        eyebrow: "creative management principle",
        title: "How to give feedback without flattening the work.",
        theme: "dark",
        paragraphs: [
          "Good creative direction protects the spark inside an early draft. I separate feedback into three clear buckets so collaborators never waste energy decoding vague reactions.",
        ],
        triad: [
          {
            label: "01 · Strategy Check",
            text: "Does this still solve the brief? If not, we re-examine the idea — never just nudge the font size.",
          },
          {
            label: "02 · Craft Check",
            text: "Specific, concrete observations on pacing, contrast, hierarchy, rhythm, or line tightness. Describe the effect, not just the fix.",
          },
          {
            label: "03 · Taste Check",
            text: "Clearly flagged as subjective preference — so the team knows what is mandatory versus open for debate.",
          },
        ],
      },
    ],
  },
  {
    slug: "placement-android-app",
    index: "05",
    title: "Placement Android App",
    subtitle: "Designing calm student placement flows for an SSIP Hackathon Finalist team",
    badge: "Hackathon Finalist",
    year: "2023 – 2024",
    client: "SSIP Hackathon Finals · Anand",
    role: "UI/UX Designer & Prototyper",
    categories: ["Digital & UI", "Branding & Design"],
    summary:
      "User-centric mobile interface design and interactive Figma prototyping created for a campus placement Android application that reached the SSIP Hackathon finals in Anand.",
    coverKind: "placement",
    accent: "olive",
    featured: false,
    deliverables: [
      "User Flow Mapping",
      "Information Architecture",
      "Mobile UI System",
      "Interactive Figma Prototype",
    ],
    tools: ["Figma", "Mobile UX", "Prototyping"],
    headlineMetric: { value: "Finalist", label: "SSIP Hackathon · Anand, Gujarat" },
    chapters: [
      {
        number: "01",
        eyebrow: "the challenge",
        title: "Campus placement portals shouldn't feel like panic-inducing spreadsheets.",
        theme: "light",
        paragraphs: [
          "Students tracking eligibility criteria, application deadlines, interview rounds, and campus announcements often bounce between WhatsApp groups, PDFs, and cluttered portals. For the SSIP Hackathon, our team set out to unify the experience into one focused Android app.",
          "My role centered on simplifying the student journey — structuring flows that surface the single next action instead of burying deadlines under administrative clutter.",
        ],
        plateKind: "placement-flows",
        plateCaption:
          "Simplified three-screen mobile architecture: Eligibility Snapshot → Drive Timeline → Application Status.",
      },
      {
        number: "02",
        eyebrow: "the outcome",
        title: "Clearer hierarchy carried the prototype to the finals.",
        theme: "cream",
        paragraphs: [
          "By testing interactive Figma flows directly against real student questions ('Am I eligible?', 'When is the deadline?', 'What round am I in?'), the judges could click through the entire experience effortlessly during our presentation.",
        ],
        bullets: [
          "Reduced multi-step drive discovery down to a single scannable eligibility card.",
          "Consistent mobile spacing, legible typography, and calm status badges.",
          "Selected as an SSIP Hackathon Finalist in Anand (10/2023 – 02/2024).",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}
