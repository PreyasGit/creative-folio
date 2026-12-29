export interface NoteSection {
  type: "paragraph" | "heading" | "quote" | "list";
  content: string | string[];
}

export interface Note {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: NoteSection[];
}

export const notes: Note[] = [
  {
    slug: "why-luxury-studios-look-the-same",
    number: "01",
    title: "Why most luxury studios on Instagram look the same",
    subtitle: "And how pacing, restraint, and one honest editorial choice break the pattern.",
    category: "Brand Strategy",
    date: "Dec 2026",
    readTime: "4 min read",
    excerpt:
      "When every brand copies the same moody LUT, gold script, and trending audio, luxury stops feeling expensive — it starts feeling templated.",
    body: [
      {
        type: "paragraph",
        content:
          "Scroll through ten wedding cinematography or boutique studio profiles in a row and you can usually swap their logos without anyone noticing. Same slow-motion confetti frame. Same warm preset pushed a little too orange. Same caption promising to capture timeless memories.",
      },
      {
        type: "paragraph",
        content:
          "The irony is that sameness is the exact opposite of luxury. A premium brand feels confident because it refuses to chase every trend happening in its neighbor's feed.",
      },
      {
        type: "heading",
        content: "The mistake is starting with templates instead of tension",
      },
      {
        type: "paragraph",
        content:
          "When I worked on The Glimpse, the real creative problem wasn't finding better fonts. It was a dual-audience tension: high-net-worth couples looking for deep emotional warmth, and corporate teams looking for crisp discipline. Trying to blend both into one shiny cliché weakens both.",
      },
      {
        type: "quote",
        content:
          "Restraint is not emptiness. It is the signal that you actually know what deserves to stay in the frame.",
      },
      {
        type: "heading",
        content: "Three practical ways to look unmistakably yours",
      },
      {
        type: "list",
        content: [
          "Cut the adjective inflation: instead of calling a photo 'magical' or 'breathtaking,' write one concrete detail the viewer can actually verify with their own eyes.",
          "Sequence the grid like a magazine issue: alternate dense emotional shots with quiet breathing-room frames so every post doesn't fight its neighbor.",
          "Publish for real habits, not hope: when we shifted posting toward peak activity windows (Mon, Tue, Sat 6–9 PM), 82% of views arrived from people who didn't follow the page yet.",
        ],
      },
      {
        type: "paragraph",
        content:
          "Taste isn't about making things fancier. It is about deciding what to leave out so the strongest moment finally gets heard.",
      },
    ],
  },
  {
    slug: "designing-a-website-like-a-quiet-room",
    number: "02",
    title: "Designing a website like a quiet room instead of a feed",
    subtitle: "Notes from building કલાત્મક Mosaic as a deliberate break from infinite scroll.",
    category: "Creative Direction",
    date: "Dec 2026",
    readTime: "3 min read",
    excerpt:
      "Most portfolios optimize for grabbing attention in half a second. What changes when you optimize for making someone pause for ten?",
    body: [
      {
        type: "paragraph",
        content:
          "The modern web treats every visitor like someone sprinting through an airport. Sticky pop-ups, auto-playing carousels, badges blinking for urgency — all competing for the same fraction of a second.",
      },
      {
        type: "paragraph",
        content:
          "When I began conceiving કલાત્મક Mosaic as a home for my own paintings and drawings, that speed felt disrespectful to the work. Nobody stands inside a physical museum asking where the 'Add to Cart' banner is. You walk slowly. You look. Sometimes a line stays with you two rooms later.",
      },
      {
        type: "heading",
        content: "Atmosphere is part of the copywriting",
      },
      {
        type: "paragraph",
        content:
          "A calm plaster wall, generous mat margins, and a plain wall label do more persuasive work than a paragraph of artist manifestos. Even the contact page changed tone once I imagined it as a dark gallery room lit by a single projector — asking 'A work stayed with you? Tell me about it.' instead of 'Get in Touch.'",
      },
      {
        type: "quote",
        content:
          "Not every page needs to convert faster. Some pages just need to make a visitor glad they walked in.",
      },
      {
        type: "paragraph",
        content:
          "Ironically, slowing a site down often makes it far more memorable — because calm stands out sharply inside a noisy browser tab bar.",
      },
    ],
  },
  {
    slug: "how-to-write-a-creative-brief-without-killing-the-idea",
    number: "03",
    title: "How to write a creative brief without killing the idea",
    subtitle: "A 1-page standard that protects clarity without scripting the creativity out of the team.",
    category: "Creative Management",
    date: "Nov 2026",
    readTime: "5 min read",
    excerpt:
      "Bad briefs fall into two traps: so vague that everyone guesses, or so prescriptive that the writer and designer become keyboard operators.",
    body: [
      {
        type: "paragraph",
        content:
          "Whenever a creative project drags through six rounds of painful revisions, the flaw usually started in week one — not in the final Figma file. Either the brief was a three-line voice note ('make it look viral and clean'), or it was a 14-slide document dictating every pixel before the concept existed.",
      },
      {
        type: "paragraph",
        content:
          "A good brief acts like the walls of a room, not the furniture inside it. It defines what cannot change so the creative team has total confidence to take risks inside the open space.",
      },
      {
        type: "heading",
        content: "The five lines I never skip",
      },
      {
        type: "list",
        content: [
          "The real problem (one sentence): what belief, perception, or habit are we actually trying to shift?",
          "Who is looking: not '22–38 urban Indians,' but a human moment — what they're annoyed by, bored of, or hoping for right now.",
          "The single takeaway: if they remember only one thought tomorrow morning, what is it?",
          "Non-goals: naming two clichés we are explicitly refusing to make saves days of wasted drafts.",
          "How we'll judge it: agreeing upfront on whether success means saves, 3-second hold rate, inquiries, or pure clarity.",
        ],
      },
      {
        type: "quote",
        content:
          "Prescribe the problem tightly. Leave the answer open enough to surprise you.",
      },
      {
        type: "paragraph",
        content:
          "Pair that with honest separation between Strategy Checks, Craft Checks, and Taste Checks during review — and suddenly teams spend less time defending revisions and more time making work worth keeping.",
      },
    ],
  },
];

export function getNoteBySlug(slug: string): Note | undefined {
  return notes.find((n) => n.slug === slug);
}
