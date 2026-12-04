import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ViewfinderCursor from "@/components/ViewfinderCursor";
import { Footer, Header, OfferBar } from "@/components/site/Chrome";
import PageTransition from "@/components/site/PageTransition";
import { PAGE_NAMES } from "@/components/site/site";
import { projects, siteConfig } from "@/lib/data";
import "./globals.css";
import "./site.css";

// Re-render hourly so time-limited offers switch themselves off.
export const revalidate = 3600;

// One free grotesk for everything (Google Fonts, open licence).
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], variable: "--font-look-c", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.descriptor}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "creative direction",
    "photography Sussex",
    "photographer Billingshurst",
    "model portfolio photography",
    "press kit for DJs and musicians",
    "PR support for artists",
    "fashion brand launch pages",
    "web design Sussex",
    "website redesign",
    "social media management",
    "Reels for local business",
    "AI agents",
    "app development UK",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.descriptor}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.descriptor}`,
    description: siteConfig.description,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  knowsAbout: [
    "Creative direction",
    "Photography",
    "Video",
    "PR support and press kits",
    "Web design and development",
    "Social media content",
    "App development",
    "AI agents and automation",
  ],
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: "+447847743022",
  description: siteConfig.description,
  address: { "@type": "PostalAddress", addressLocality: "Billingshurst", addressRegion: "West Sussex", addressCountry: "GB" },
  areaServed: ["West Sussex", "Surrey", "London", "South East England"],
  sameAs: [siteConfig.social.instagram, siteConfig.social.linkedin].filter(Boolean),
};

// Names shown on the loading screen between pages.
const pageNames = {
  ...PAGE_NAMES,
  ...Object.fromEntries(projects.map((p) => [`work/${p.slug}`, p.client === "Concept" ? p.industry : p.client])),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning data-scroll-behavior="smooth" className={hostGrotesk.variable}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <div data-look="c" className="look look-c flex min-h-screen flex-col">
          <OfferBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <PageTransition names={pageNames} />
          <ViewfinderCursor />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
