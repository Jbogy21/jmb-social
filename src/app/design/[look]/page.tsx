import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesignPreview, { LOOKS, type Look } from "@/components/design/DesignPreview";
import { lookA, lookBBody, lookBDisplay, lookC } from "../fonts";
import "../looks.css";

// Preview-only pages for comparing three design directions. Not linked from the site, not in
// the sitemap, and marked noindex. Remove this folder once a direction is chosen and rolled out.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOOKS.map((l) => ({ look: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ look: string }> }): Promise<Metadata> {
  const { look } = await params;
  const found = LOOKS.find((l) => l.id === look);
  return {
    title: `Design ${look.toUpperCase()} · ${found?.name ?? ""} (preview)`,
    robots: { index: false, follow: false },
  };
}

const fontsFor: Record<Look, string> = {
  a: lookA.variable,
  b: `${lookBDisplay.variable} ${lookBBody.variable}`,
  c: lookC.variable,
};

export default async function DesignPage({ params }: { params: Promise<{ look: string }> }) {
  const { look } = await params;
  if (!LOOKS.some((l) => l.id === look)) notFound();
  return <DesignPreview look={look as Look} fontClass={fontsFor[look as Look]} />;
}
