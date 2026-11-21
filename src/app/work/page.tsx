import type { Metadata } from "next";
import { projects } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work from JMB Social, grouped by fashion and creative, photography, music and events, websites, local business, content and campaigns, and digital builds.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero>
        <div className="container-edge">
          <SectionLabel label="Work" tone="cream" />
          <h1 className="mt-6 max-w-3xl font-sans text-[clamp(2.6rem,6.4vw,5.5rem)] font-light leading-[0.98] tracking-[-0.045em] text-cream [text-shadow:0_2px_30px_rgba(10,12,8,0.35)]">
            Selected <span className="font-display whitespace-nowrap font-normal italic tracking-[-0.03em] text-[#f1e3b0]">work.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85">
            Real projects for independent businesses across Sussex, Surrey and
            London, plus the studio site itself. The creative and photography
            side is new, so that work appears here as it is finished, and only
            once everyone in it has agreed. Concept projects are clearly
            labelled and show how I would approach apps and AI agents.
          </p>
        </div>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-edge">
          <h2 className="sr-only">All projects</h2>
          <WorkGrid projects={projects} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
