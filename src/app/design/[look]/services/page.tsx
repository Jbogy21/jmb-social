import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Buttons, ContactBand, FaqSection, PageHero, ServiceRows, Steps } from "@/components/design/blocks";
import { callHref, SERVICES, SIDES, lp, type Look } from "@/components/design/site";
import { faqSets } from "@/lib/data";

export const metadata: Metadata = { title: "What I do (preview)" };

export default async function ServicesPage({ params }: { params: Promise<{ look: string }> }) {
  const look = (await params).look as Look;
  const groups = SIDES.map((side, i) => ({
    side,
    list: SERVICES.filter((s) => s.side === side.id),
    start: 1 + SIDES.slice(0, i).reduce((n, prev) => n + SERVICES.filter((s) => s.side === prev.id).length, 0),
  }));
  return (
    <>
      <PageHero
        look={look}
        label="What I do"
        title="Creative work first. Local business too."
        intro="Creative direction, PR and photography for people building a name, and websites, content and ads for the local businesses around them. Every project is planned, made and looked after by me."
      >
        <Buttons>
          <a href={lp(look, "/contact")} className="lk-btn">Start a project</a>
          <a href={callHref(look)} className="lk-btn-ghost">Schedule a call</a>
        </Buttons>
      </PageHero>

      {groups.map(({ side, list, start }) => {
        return (
          <section key={side.id} className="lk-rule py-16 md:py-24">
            <div className="lk-wrap">
              <RevealOnScroll className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="lk-label flex items-center gap-2.5">
                  <span className="lk-dot" aria-hidden="true" />
                  {side.name}
                </p>
                {side.id !== "digital" && (
                  <a href={lp(look, side.path)} className="lk-link text-sm">
                    The {side.id === "creative" ? "creative" : "local business"} side
                  </a>
                )}
              </RevealOnScroll>
              <div className="mt-6">
                <ServiceRows look={look} list={list} start={start} />
              </div>
            </div>
          </section>
        );
      })}

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-10 md:grid-cols-12">
          <RevealOnScroll className="md:col-span-5">
            <p className="lk-label">Prices</p>
            <h2 className="lk-h2 mt-4 text-4xl md:text-6xl">Agreed in writing, before anything starts.</h2>
          </RevealOnScroll>
          <RevealOnScroll className="md:col-span-6 md:col-start-7 md:self-end" delay={90}>
            <p className="lk-body text-[17px]">
              Every project is different, so the price comes after a short call, in writing, with the scope and the
              timeline. You pay me directly, and nothing starts until you&rsquo;ve agreed it.
            </p>
            <a href={lp(look, "/contact")} className="lk-link mt-6 inline-block text-sm">Ask for a price</a>
          </RevealOnScroll>
        </div>
      </section>

      <Steps />

      <FaqSection look={look} items={[faqSets.general[2], faqSets.general[1], faqSets.general[0], faqSets.general[3]]} />

      <ContactBand look={look} />
    </>
  );
}
