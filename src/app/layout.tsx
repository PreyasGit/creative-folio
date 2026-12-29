import type { Metadata } from "next";
import { Gloock, Sora, Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/content/site";

const gloock = Gloock({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600"],
  variable: "--font-gujarati",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Creative Strategist, Designer & Visual Artist`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.metaDescription,
  keywords: [
    "Preyas Mistry",
    "Creative Strategist",
    "Creative Management",
    "Social Media Strategy",
    "Graphic Design",
    "UI/UX Design",
    "Video Editing",
    "Digital Illustration",
    "Kalatmak Mosaic",
    "કલાત્મક Mosaic",
  ],
  openGraph: {
    title: `${siteConfig.name} — Creative Portfolio`,
    description: siteConfig.metaDescription,
    type: "website",
    locale: "en_IN",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Creative Strategist, Designer & Visual Storyteller",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressCountry: "IN",
  },
  sameAs: [
    "https://kalatmak-mosaic.vercel.app",
    "https://preyas-portfolio.vercel.app",
    "https://www.behance.net/preyasmistry",
    "https://www.linkedin.com/in/preyas-mistry-1694ba259/",
    "https://www.instagram.com/preyas.coffee/",
    "https://github.com/PreyasGit",
  ],
  hasPart: {
    "@type": "VisualArtwork",
    name: "કલાત્મક Mosaic — Art Gallery by Preyas Mistry",
    url: "https://kalatmak-mosaic.vercel.app",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${gloock.variable} ${sora.variable} ${notoSansGujarati.variable}`}
    >
      <body className="min-h-screen bg-canvas text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="min-h-[calc(100vh-5rem)]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
