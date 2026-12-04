import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/design/Chrome";
import PageTransition from "@/components/design/PageTransition";
import Switcher from "@/components/design/Switcher";
import { LOOKS, PAGE_NAMES, type Look } from "@/components/design/site";
import { projects } from "@/lib/data";
import { lookA, lookC } from "../fonts";
import "../looks.css";

// The new multi-page site, previewed in two looks: /design/a (Studio) and /design/c (Night).
// Preview only: not linked from the live site, not in the sitemap, and marked noindex.
// Remove this folder once a look is chosen and rolled out to the real pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOOKS.map((l) => ({ look: l.id }));
}

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function DesignLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ look: string }>;
}) {
  const { look } = await params;
  if (!LOOKS.some((l) => l.id === look)) notFound();
  const names = { ...PAGE_NAMES, ...Object.fromEntries(projects.map((p) => [`work/${p.slug}`, p.client])) };
  return (
    <div data-look={look} className={`look look-${look} ${look === "a" ? lookA.variable : lookC.variable}`}>
      <Header look={look as Look} />
      <div>{children}</div>
      <Footer look={look as Look} />
      <Switcher />
      <PageTransition names={names} />
    </div>
  );
}
