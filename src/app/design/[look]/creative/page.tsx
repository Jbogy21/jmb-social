import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import { ScrollWords } from "@/components/design/ScrollMotion";
import {
  Buttons,
  CollabRow,
  ContactBand,
  FaqSection,
  Lanes,
  PageHero,
  PhotoFrames,
  PressKitSample,
  SectionHead,
  ServiceCards,
  Steps,
  mid,
} from "@/components/design/blocks";
import { callHref, lp, type Look } from "@/components/design/site";
import { faqSets, firstProjectsOffer, pressOffer } from "@/lib/data";

export const metadata: Metadata = { title: "Creative (preview)" };

export default async function CreativePage({ params }: { params: Promise<{ look: string }> }) {
  const look = (await params).look as Look;
  const places = firstProjectsOffer.placesOpen;
  return (
    <>
      <PageHero
        look={look}
        label="Creative, PR & photography"
        title="For people building a name."
        intro="Models, fashion brands, musicians and DJs: the direction, the press kit, the photos and the pages that give your work somewhere to land. Planned, shot and made by me."
      >
        <Buttons>
          <a href={lp(look, "/contact")} className="lk-btn">Start a project</a>
          <a href={callHref(look)} className="lk-btn-ghost">Schedule a call</a>
        </Buttons>
      </PageHero>

      <section className="lk-rule py-24 md:py-32">
        <div className="lk-wrap">
          <ScrollWords
            className={`lk-h2 max-w-6xl ${look === "a" ? "text-[8.6vw] md:text-[5.2vw] xl:text-[4.8rem]" : "text-[8.4vw] md:text-[4.8vw] xl:text-[4.4rem]"}`}
            text="Good work gets missed when there's nowhere to send people. I build the place they land, and help you get it in front of the right eyes."
          />
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead
            label="First projects"
            title="Three ways in."
            side={
              <>
                {places !== null && places > 0 && (
                  <span className="mb-2 flex items-center gap-2.5 !text-[var(--lk-fg)]">
                    <span className="lk-dot" aria-hidden="true" />
                    {places} places open
                  </span>
                )}
                My first creative projects, at an introductory rate agreed in writing.
              </>
            }
          />
          <div className="mt-12">
            <Lanes />
          </div>
          <RevealOnScroll className="mt-12 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="lk-label">{firstProjectsOffer.inReturnTitle}</p>
            </div>
            <ul className="md:col-span-7">
              {firstProjectsOffer.inReturn.map((x) => (
                <li key={x} className="lk-rule lk-body flex gap-4 py-4 text-[15px]">
                  <span className="lk-dot mt-[0.55em] shrink-0" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="What I do" title="The creative side." side={<a href={lp(look, "/services")} className="lk-link">Everything I do</a>} />
          <div className="mt-12">
            <ServiceCards look={look} side="creative" />
          </div>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="PR & press kits" title={pressOffer.headline} side={pressOffer.note} />
          <div className="mt-12">
            <PressKitSample />
          </div>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <div className="grid gap-10 md:grid-cols-12">
            <RevealOnScroll className="md:col-span-6">
              <p className="lk-label">Photography & video</p>
              <h2 className={`lk-h2 mt-4 ${mid}`}>Photos that look like you.</h2>
            </RevealOnScroll>
            <RevealOnScroll className="lk-body text-[17px] md:col-span-5 md:col-start-8 md:self-end" delay={90}>
              <p>
                Portraits, press photos, lookbooks, behind-the-scenes and short video. I&rsquo;m studying A level Photography
                alongside running JMB Social, and I edit every good shot, not a small fixed number.
              </p>
              <a href={lp(look, "/services/photography")} className="lk-link mt-5 inline-block text-sm">Photography & video</a>
            </RevealOnScroll>
          </div>
          <div className="mt-12">
            <PhotoFrames />
          </div>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Work" title="In production." side={<a href={lp(look, "/work")} className="lk-link">All work</a>} />
          <div className="mt-10">
            <CollabRow />
          </div>
        </div>
      </section>

      <Steps />

      <FaqSection look={look} items={faqSets.creative} />

      <ContactBand look={look} title="Building a name? Let's talk." />
    </>
  );
}
