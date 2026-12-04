import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import { ContactBand, FaqList, PageHero } from "@/components/site/blocks";
import { ALL_FAQ_GROUPS } from "@/components/site/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about working with JMB Social: payments, timings, travel, who owns the photos and the website, and what happens after launch.",
  alternates: { canonical: "/faq" },
};

const idOf = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  return (
    <>
      <PageHero
       
        label="FAQ"
        title="Good questions, straight answers."
        intro="How working with me works: payments, timings, photos, websites and more. If yours isn't here, just ask."
      />

      <section className="pb-20 md:pb-28">
        <div className="lk-wrap grid gap-12 md:grid-cols-12">
          <nav aria-label="Topics" className="md:col-span-3">
            <ul className="flex flex-wrap gap-2 md:sticky md:top-[104px] md:flex-col md:gap-3">
              {ALL_FAQ_GROUPS.map((g) => (
                <li key={g.title}>
                  <a href={`#${idOf(g.title)}`} className="lk-tag md:!border-0 md:!bg-transparent md:!p-0 md:hover:underline">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-16 md:col-span-9">
            {ALL_FAQ_GROUPS.map((g) => (
              <RevealOnScroll key={g.title}>
                <section id={idOf(g.title)} className="scroll-mt-[96px]">
                  <h2 className="lk-h2 text-3xl md:text-4xl">{g.title}</h2>
                  <div className="mt-6">
                    <FaqList items={g.items} />
                  </div>
                </section>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ContactBand title="Still wondering?" />
    </>
  );
}
