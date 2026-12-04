import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  Buttons,
  ContactBand,
  FaqSection,
  Included,
  Lanes,
  PageHero,
  PhotoFrames,
  PressKitSample,
  ReelsBlock,
  SectionHead,
  ServiceRows,
  Steps,
  WorkRows,
} from "@/components/site/blocks";
import { callHref, SERVICES, SIDES } from "@/components/site/site";
import { christmasOffer, isChristmasOfferActive, projects } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service } = await params;
  const s = SERVICES.find((x) => x.slug === service);
  if (!s) return {};
  return { title: s.name, description: `${s.headline} ${s.intro}`.slice(0, 300), alternates: { canonical: `/services/${s.slug}` } };
}

function Feature({ feature }: { feature: NonNullable<(typeof SERVICES)[number]["feature"]> }) {
  if (feature === "reels") return <ReelsBlock title="Reels for a local garage." />;
  const wrap = (label: string, title: string, side: string, body: ReactNode) => (
    <section className="lk-rule py-20 md:py-28">
      <div className="lk-wrap">
        <SectionHead label={label} title={title} side={side} />
        <div className="mt-12">{body}</div>
      </div>
    </section>
  );
  switch (feature) {
    case "lanes":
      return wrap(
        "First projects",
        "Three ways in.",
        "My first creative projects are at an introductory rate, agreed in writing. In return, I ask to show the finished work.",
        <Lanes />,
      );
    case "presskit":
      return wrap("Sample", "What you'd get.", "A made-up DJ, so you can see the real thing without anyone's name on it.", <PressKitSample />);
    case "photos":
      return wrap(
        "Photography",
        "Where the photos will go.",
        "Real shoots go up once they're final and everyone in them has agreed in writing.",
        <PhotoFrames />,
      );
    case "sites":
      return wrap(
        "Websites",
        "Sites I've built.",
        "Open one to see the brief and the build.",
        <WorkRows list={projects.filter((p) => p.status === "client" && p.categories.includes("WEB"))} />,
      );
    case "concepts":
      return wrap(
        "Concepts",
        "How I'd approach it.",
        "Concepts, labelled as concepts, until there's client work to show.",
        <WorkRows list={projects.filter((p) => p.status === "concept")} drift={false} />,
      );
  }
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const s = SERVICES.find((x) => x.slug === service);
  if (!s) notFound();
  const side = SIDES.find((x) => x.id === s.side);
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero label={`What I do · ${s.name}`} title={s.headline} intro={s.intro}>
        <Buttons>
          <Link href="/contact" className="lk-btn">Start a project</Link>
          <a href={callHref()} className="lk-btn-ghost">Schedule a call</a>
        </Buttons>
      </PageHero>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-12 md:grid-cols-12">
          <RevealOnScroll className="md:col-span-4">
            <p className="lk-label">Who it&rsquo;s for</p>
            <p className="lk-h3 mt-5 text-2xl leading-snug">{s.forWho}</p>
            {side && side.id !== "digital" && (
              <Link href={side.path} className="lk-link mt-6 inline-block text-sm">
                The {side.id === "creative" ? "creative" : "local business"} side
              </Link>
            )}
            <div className="lk-rule mt-10 pt-6">
              <p className="lk-label">Price</p>
              {s.price ? (
                <>
                  <p className="lk-h2 mt-4 text-4xl md:text-[2.75rem]">{s.price.from}</p>
                  <p className="lk-body mt-3 text-[15px]">{s.price.detail}</p>
                </>
              ) : (
                <p className="lk-h3 mt-4 text-2xl">Quoted per project</p>
              )}
              <p className="lk-body mt-3 text-[15px]">
                {s.price?.fixed ? "Scope and timing are agreed in writing first." : "Your exact price comes in writing after a short call."}
              </p>
              {s.price && isChristmasOfferActive() && (
                <p className="lk-body mt-4 flex items-start gap-2.5 text-[15px] !text-[var(--lk-fg)]">
                  <span className="lk-dot mt-[0.5em] shrink-0" aria-hidden="true" />
                  {christmasOffer.short}, if you book by {christmasOffer.endsLabel}.
                </p>
              )}
            </div>
          </RevealOnScroll>
          <div className="md:col-span-8">
            <p className="lk-label">What&rsquo;s included</p>
            <div className="mt-3">
              <Included items={s.includes} />
            </div>
          </div>
        </div>
      </section>

      {s.feature && <Feature feature={s.feature} />}

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-10 md:grid-cols-12">
          <RevealOnScroll className="md:col-span-4">
            <p className="lk-label">Good to know</p>
            <h2 className="lk-h2 mt-4 text-4xl md:text-5xl">Straight answers.</h2>
          </RevealOnScroll>
          <ul className="md:col-span-8">
            {[...s.notes, "Scope, timeline and price are agreed in writing before anything starts, and you pay me directly."].map((n, i) => (
              <RevealOnScroll key={n} delay={i * 60}>
                <li className="lk-rule lk-body flex gap-4 py-5 text-[17px]">
                  <span className="lk-dot mt-[0.6em] shrink-0" aria-hidden="true" />
                  {n}
                </li>
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      <Steps />

      <FaqSection items={s.faq} />

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Also" title="Everything else I do." side={<Link href="/services" className="lk-link">What I do</Link>} />
          <div className="mt-10">
            <ServiceRows list={others} />
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
