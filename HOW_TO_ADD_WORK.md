# How to Add More Projects & Works

Everything on this portfolio is **data-driven**. You never need to edit page layouts or React components to add a new project, visual piece, or note.

---

## 1. Add a New Case Study (`/work/[slug]`)

1. *(Optional)* Drop your images into `public/images/<project-slug>/` (e.g., `cover.webp`, `grid.webp`).
2. Open `src/content/projects.ts` and add a new object inside `export const projects: Project[] = [...]`:

```ts
{
  slug: "my-new-project",              // becomes /work/my-new-project
  index: "06",
  title: "Project Title",
  subtitle: "One-line strategic or creative angle.",
  badge: "Client Case Study",          // or "Living Project" | "Concept Study" | "System Study"
  year: "2027",
  client: "Brand Name · City",
  role: "Creative Strategy, Social & Design",
  categories: ["Strategy & Social", "Branding & Design"],
  summary: "Short 2-line description shown on the home grid.",
  coverKind: "glimpse",                // fallback visual if coverImage isn't set
  coverImage: "/images/my-new-project/cover.webp", // <-- your real image!
  externalUrl: "https://...",          // optional live link
  externalLabel: "View live",
  accent: "terracotta",                // "gold" | "terracotta" | "olive"
  featured: true,
  deliverables: ["Brand Strategy", "Social Layouts", "Reels Editing"],
  tools: ["Affinity", "Figma", "DaVinci Resolve"],
  headlineMetric: { value: "+24%", label: "Organic reach growth" },
  chapters: [
    {
      number: "01",
      eyebrow: "the brief",
      title: "Clear headline for chapter one.",
      theme: "light",                  // "light" | "cream" | "dark"
      paragraphs: [
        "Explain the context, audience tension, or challenge here.",
      ],
      bullets: ["Goal one", "Goal two"],
      // Optional extras: callout, triad, metrics, palette, copyBank, toolbar, pipeline
    },
  ],
}
```

The new project automatically appears on:
- The Home page grid + category filter tabs
- Its own dedicated `/work/my-new-project` page
- The Next Case Study link at the bottom of the previous project

---

## 2. Add a Standalone Visual Piece (`/visuals`)

1. Drop your image/poster/still into `public/images/visuals/`.
2. Open `src/content/visuals.ts` and add a new object inside `export const visuals: VisualItem[] = [...]`:

```ts
{
  id: "unique-id",
  title: "Campaign Poster",
  category: "Branding", // "Branding" | "Social & Content" | "UI/UX" | "Illustration" | "Video & Motion"
  year: "2027",
  tool: "Affinity · Illustrator",
  aspect: "portrait",   // "portrait" | "square" | "landscape"
  caption: "1–2 lines explaining the visual choice.",
  image: "/images/visuals/my-poster.webp", // <-- replaces the placeholder card!
  plateTheme: "charcoal",
  plateTag: "Poster",
  plateHeadline: "Campaign Poster",
  plateSubline: "Fallback label",
}
```

---

## 3. Add a New Note / Essay (`/notes/[slug]`)

Open `src/content/notes.ts` and add a new object inside `export const notes: Note[] = [...]` with `slug`, `number`, `title`, `subtitle`, `category`, `date`, `readTime`, `excerpt`, and `body` blocks (`paragraph`, `heading`, `quote`, `list`).

---

## 4. Update Bio, Skills, Tools, or Contact Info

Edit `src/content/site.ts` — changes automatically update the Hero, About page, Footer, and Inquire page.
