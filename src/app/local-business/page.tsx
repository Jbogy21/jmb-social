import Link from "next/link";
import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import { ScrollWords } from "@/components/site/ScrollMotion";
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
} from "@/components/site/blocks";
import { callHref } from "@/components/site/site";
import { faqSets, freeReview, projects, siteConfig, testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Local business",
  description:
    "Websites, Reels and ads for trades, shops and workshops across Sussex, Surrey and London, built so customers trust you before they call.",
  alternates: { canonical: "/local-business" },
};

export default function LocalPage() {
  const client = projects.filter((p) => p.status === "client");
  return (
    <>
      <PageHero
       
        label="Local business & trades"
        title="Look as good online as you are in real life."
        intro="Websites, Reels and ads for trades, shops and workshops that are short on time. Built so customers trust you before they pick up the phone."
      >
        <Buttons>
          <Link href="/contact" className="lk-btn">Start a project</Link>
          <a href={callHref()} className="lk-btn-ghost">Schedule a call</a>
        </Buttons>
      </PageHero>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Work" title="Businesses I've worked with." side={<Link href="/work" className="lk-link">All work</Link>} />
          <div className="mt-10 md:mt-14">
            <WorkRows list={client} />
          </div>
        </div>
      </section>

      <ReelsBlock title="Check out the Reels I made for a local garage." />

      <section className="lk-rule py-24 md:py-32">
        <div className="lk-wrap">
          <ScrollWords
            className="lk-h2 max-w-6xl text-[8.4vw] md:text-[4.8vw] xl:text-[4.4rem]"
            text="People look you up before they call. A clear website and a steady feed of real work do a lot of the talking for you."
          />
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="What I do" title="For local business." side={<Link href="/services" className="lk-link">Everything I do</Link>} />
          <div className="mt-12">
            <ServiceCards side="local" />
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
              <Link href="/contact" className="lk-btn">Ask for a review</Link>
              <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="lk-btn-ghost">WhatsApp</a>
            </Buttons>
          </RevealOnScroll>
        </div>
      </section>

      <Steps />

      <FaqSection items={faqSets.local} />

      <ContactBand title="Ready when you are." />
    </>
  );
}
