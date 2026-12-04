import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import { ScrollWords } from "@/components/design/ScrollMotion";
import {
  Buttons,
  ContactBand,
  FaqSection,
  PageHero,
  ReelsBlock,
  SectionHead,
  ServiceCards,
  Steps,
  Testimonial,
  WorkRows,
  mid,
} from "@/components/design/blocks";
import { callHref, lp, type Look } from "@/components/design/site";
import { faqSets, freeReview, projects, siteConfig, testimonials } from "@/lib/data";

export const metadata: Metadata = { title: "Local business (preview)" };

export default async function LocalPage({ params }: { params: Promise<{ look: string }> }) {
  const look = (await params).look as Look;
  const client = projects.filter((p) => p.status === "client");
  return (
    <>
      <PageHero
        look={look}
        label="Local business & trades"
        title="Look as good online as you are in real life."
        intro="Websites, Reels and ads for trades, shops and workshops that are short on time. Built so customers trust you before they pick up the phone."
      >
        <Buttons>
          <a href={lp(look, "/contact")} className="lk-btn">Start a project</a>
          <a href={callHref(look)} className="lk-btn-ghost">Schedule a call</a>
        </Buttons>
      </PageHero>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Work" title="Businesses I've worked with." side={<a href={lp(look, "/work")} className="lk-link">All work</a>} />
          <div className="mt-10 md:mt-14">
            <WorkRows look={look} list={client} />
          </div>
        </div>
      </section>

      <ReelsBlock title="Check out the Reels I made for a local garage." />

      <section className="lk-rule py-24 md:py-32">
        <div className="lk-wrap">
          <ScrollWords
            className={`lk-h2 max-w-6xl ${look === "a" ? "text-[8.6vw] md:text-[5.2vw] xl:text-[4.8rem]" : "text-[8.4vw] md:text-[4.8vw] xl:text-[4.4rem]"}`}
            text="People look you up before they call. A clear website and a steady feed of real work do a lot of the talking for you."
          />
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="What I do" title="For local business." side={<a href={lp(look, "/services")} className="lk-link">Everything I do</a>} />
          <div className="mt-12">
            <ServiceCards look={look} side="local" />
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="lk-rule py-20 md:py-28">
          <div className="lk-wrap">
            <p className="lk-label">In their words</p>
            <div className="mt-8 flex flex-col gap-14">
              {testimonials.map((t) => (
                <Testimonial key={t.business} project={t.project ?? ""} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-10 md:grid-cols-12">
          <RevealOnScroll className="md:col-span-6">
            <p className="lk-label">{freeReview.title}</p>
            <h2 className={`lk-h2 mt-4 ${mid}`}>{freeReview.headline}</h2>
          </RevealOnScroll>
          <RevealOnScroll className="md:col-span-5 md:col-start-8 md:self-end" delay={90}>
            <p className="lk-body text-[17px]">{freeReview.detail}</p>
            <Buttons>
              <a href={lp(look, "/contact")} className="lk-btn">Ask for a review</a>
              <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="lk-btn-ghost">WhatsApp</a>
            </Buttons>
          </RevealOnScroll>
        </div>
      </section>

      <Steps />

      <FaqSection look={look} items={faqSets.local} />

      <ContactBand look={look} title="Ready when you are." />
    </>
  );
}
