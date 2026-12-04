import Link from "next/link";
import type { Metadata } from "next";
import RevealOnScroll from "@/components/RevealOnScroll";
import { ContactBand, MeCard, PageHero, PhotoToCome, SectionHead, Steps, mid } from "@/components/site/blocks";
import { background, founder, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hi, I'm Jackson. JMB Social is my founder-led Creative & Growth Studio in Billingshurst, West Sussex: creative direction, PR, photography, websites and content.",
  alternates: { canonical: "/about" },
};

// The studio badge, kept from the current About page.
function Badge() {
  return (
    <div className="lk-card flex aspect-[4/5] w-full flex-col justify-between p-7 md:p-9">
      <p className="lk-label">JMB / 001</p>
      <div>
        <p className="lk-h1 text-[5.5rem] leading-none md:text-[7rem]">JMB</p>
        <p className="lk-label mt-3 !text-[var(--lk-accent)]">Social</p>
      </div>
      <ul className="lk-label flex flex-col gap-2 border-t border-[var(--lk-line)] pt-5">
        <li>Founder-led</li>
        <li>Design · Engineering · AI · Growth</li>
        <li>UK / 2026</li>
      </ul>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero label="About" title="Hi, I'm Jackson." intro={`${siteConfig.descriptor}, founder-led, based in Billingshurst, West Sussex.`} />

      <section className="pb-20 md:pb-28">
        <div className="lk-wrap grid gap-10 md:grid-cols-12 md:gap-12">
          <RevealOnScroll className="md:col-span-5">
            <PhotoToCome label="Portrait of Jackson · photo coming" className="aspect-[4/5] w-full" />
          </RevealOnScroll>
          <div className="flex flex-col gap-6 md:col-span-6 md:col-start-7 md:self-center">
            {founder.story.map((para, i) => (
              <RevealOnScroll key={i} delay={i * 60}>
                <p className={i === 0 ? "lk-h3 text-2xl leading-snug md:text-[1.7rem]" : "lk-body text-[17px]"}>{para}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-12 md:grid-cols-12">
          <RevealOnScroll className="md:col-span-5">
            <p className="lk-label">The motto</p>
            <h2 className={`lk-h2 mt-4 ${mid}`}>Design&nbsp;· Engineering&nbsp;· AI&nbsp;· Growth</h2>
            <p className="lk-body mt-6 text-[17px]">
              One person who can plan it, shoot it, build it and help it grow, so nothing gets lost between people.
            </p>
          </RevealOnScroll>
          <RevealOnScroll className="grid grid-cols-2 gap-4 md:col-span-6 md:col-start-7" delay={90}>
            <Badge />
            <MeCard />
          </RevealOnScroll>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Background" title="Where I've been." />
          <ol className="mt-10">
            {background.map((b) => (
              <RevealOnScroll key={b.org}>
                <li className="lk-rule grid gap-4 py-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="lk-h3 text-2xl">
                      {b.href ? (
                        <a href={b.href} target="_blank" rel="noopener noreferrer" className="lk-link no-underline hover:underline">
                          {b.org}
                        </a>
                      ) : (
                        b.org
                      )}
                    </p>
                    <p className="lk-label mt-2">
                      {b.role} · {b.dates}
                    </p>
                  </div>
                  <p className="lk-body text-[15px] md:col-span-7 md:col-start-6">{b.description}</p>
                </li>
              </RevealOnScroll>
            ))}
            <RevealOnScroll>
              <li className="lk-rule grid gap-4 py-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="lk-h3 text-2xl">A level Photography</p>
                  <p className="lk-label mt-2">Studying now</p>
                </div>
                <p className="lk-body text-[15px] md:col-span-7 md:col-start-6">
                  Studying A level Photography alongside running JMB Social.
                </p>
              </li>
            </RevealOnScroll>
          </ol>
        </div>
      </section>

      <Steps title="How I work, in three steps." />

      <section className="lk-rule py-16">
        <div className="lk-wrap flex flex-wrap items-center justify-between gap-6">
          <p className="lk-h3 text-2xl">Want to see the work first?</p>
          <Link href="/work" className="lk-btn-ghost">
            See the work <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <ContactBand title="Say hello." />
    </>
  );
}
