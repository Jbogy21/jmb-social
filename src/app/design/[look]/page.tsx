import type { Metadata } from "next";
import Image from "next/image";
import ChapterStage from "@/components/ChapterStage";
import RevealOnScroll from "@/components/RevealOnScroll";
import { ScrollWords } from "@/components/design/ScrollMotion";
import {
  Buttons,
  CollabRow,
  ContactBand,
  FaqSection,
  MeCard,
  PhotoToCome,
  ReelsBlock,
  ScrollBand,
  SectionHead,
  ServiceCards,
  Steps,
  WorkRows,
  mid,
} from "@/components/design/blocks";
import { callHref, lp, type Look } from "@/components/design/site";
import { faqSets, founder, projects, siteConfig } from "@/lib/data";

export const metadata: Metadata = { title: "Home (preview)" };

const INTRO =
  "Creative direction, PR and photography for models, fashion brands, musicians and DJs. Websites and content for local businesses. I'm Jackson, and I do the work myself.";

function Doors({ look }: { look: Look }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
      {[
        ["01", "Creative, PR & photography", "/creative"],
        ["02", "Local business & trades", "/local-business"],
      ].map(([n, t, path]) => (
        <a key={n} href={lp(look, path)} className="lk-rule group flex items-baseline justify-between gap-4 py-4">
          <span className="flex items-baseline gap-4">
            <span className="lk-label">{n}</span>
            <span className="lk-h3 text-lg">{t}</span>
          </span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      ))}
    </div>
  );
}

function Hero({ look }: { look: Look }) {
  const buttons = (
    <Buttons>
      <a href={lp(look, "/contact")} className="lk-btn">Start a project</a>
      <a href={callHref(look)} className="lk-btn-ghost">Schedule a call</a>
    </Buttons>
  );
  if (look === "a") {
    return (
      <section className="lk-wrap flex min-h-[calc(100svh-72px)] flex-col justify-between gap-12 pb-20 pt-10 md:pt-14">
        <div className="flex items-start justify-between gap-6">
          <p className="lk-label lk-rise flex items-center gap-2.5">
            <span className="lk-dot" aria-hidden="true" />
            {siteConfig.descriptor} · Billingshurst, West Sussex
          </p>
          <MeCard className="lk-rise hidden w-40 [animation-delay:300ms] md:block lg:w-48" />
        </div>
        <div className="grid items-end gap-8 md:grid-cols-12">
          <h1 className="lk-h1 lk-rise text-[15vw] [animation-delay:80ms] md:col-span-8 md:text-[9.4vw] xl:text-[8.6rem]">
            Be impossible to ignore.
          </h1>
          <div className="lk-rise [animation-delay:200ms] md:col-span-4">
            <p className="lk-body text-[17px]">{INTRO}</p>
            {buttons}
          </div>
        </div>
        <Doors look={look} />
      </section>
    );
  }
  return (
    <section className="lk-glow">
      <div className="lk-wrap grid min-h-[calc(100svh-72px)] content-between gap-12 pb-20 pt-12 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-8">
          <p className="lk-label lk-rise flex items-center gap-2.5">
            <span className="lk-dot" aria-hidden="true" />
            {siteConfig.descriptor} · Billingshurst, West Sussex
          </p>
          <h1 className="lk-h1 lk-rise mt-8 text-[15vw] [animation-delay:80ms] md:text-[8.4vw] xl:text-[7.6rem]">
            Be impossible to ignore.
          </h1>
          <p className="lk-body lk-rise mt-8 max-w-xl text-lg [animation-delay:160ms]">{INTRO}</p>
          <div className="lk-rise [animation-delay:240ms]">{buttons}</div>
        </div>
        <div className="lk-rise hidden [animation-delay:300ms] md:col-span-3 md:col-start-10 md:block md:self-center">
          <MeCard />
        </div>
        <div className="md:col-span-12">
          <Doors look={look} />
        </div>
      </div>
    </section>
  );
}

function Side({ look, n, label, title, body, cta, path, image, alt, caption }: {
  look: Look; n: string; label: string; title: string; body: string; cta: string; path: string; image: string; alt: string; caption: string;
}) {
  return (
    <div className="lk-wrap flex h-full flex-col justify-center gap-5 pb-[calc(var(--chrome)+0.75rem)] pt-[calc(var(--hdr)+0.25rem)] md:grid md:grid-cols-12 md:content-center md:items-center md:gap-14 md:pb-24">
      <div className="order-2 shrink-0 md:order-1 md:col-span-6">
        <p className="lk-label flex items-center gap-2.5">
          <span className="lk-dot" aria-hidden="true" />
          {n} · {label}
        </p>
        <h2 className="lk-h2 mt-4 text-[9vw] md:mt-5 md:text-[4.6vw] xl:text-[4.4rem]">{title}</h2>
        <p className="lk-body mt-4 max-w-md text-[15px] md:mt-6 md:text-base [@media(max-height:600px)]:hidden">{body}</p>
        <a href={lp(look, path)} className="lk-btn mt-5 md:mt-8">
          {cta} <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="relative order-1 max-h-[15rem] min-h-[7rem] w-full flex-1 md:order-2 md:col-span-6 md:h-[min(62svh,34rem)] md:max-h-none md:flex-none">
        <div className="lk-photo absolute inset-0">
          <Image src={image} alt={alt} fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover object-left-top" />
          <span className="lk-label absolute bottom-3 left-3 bg-[var(--lk-bg)] px-2.5 py-1.5 !text-[var(--lk-fg)]">{caption}</span>
        </div>
      </div>
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ look: string }> }) {
  const look = (await params).look as Look;
  const clientWork = projects.filter((p) => p.status === "client");
  return (
    <>
      <Hero look={look} />

      <ScrollBand look={look} />

      <section className="lk-rule py-24 md:py-36">
        <div className="lk-wrap">
          <ScrollWords
            className={`lk-h2 max-w-6xl ${look === "a" ? "text-[8.6vw] md:text-[5.4vw] xl:text-[5rem]" : "text-[8.4vw] md:text-[5vw] xl:text-[4.6rem]"}`}
            text="I help people building a name, and the local businesses around them, look as good online as they are in real life. One person, start to finish."
          />
        </div>
      </section>

      <div id="sides">
        <ChapterStage
          id="sides-stage"
          chapters={[
            <Side
              key="creative"
              look={look}
              n="01"
              label="Creative, PR & photography"
              title="Building a name in fashion, music or modelling?"
              body="Portfolios, press kits, launch pages, photography and video that give your work somewhere to land."
              cta="The creative side"
              path="/creative"
              image="/samples/press-kit/ember-night-press-kit.png"
              alt="A sample press kit for a fictional artist"
              caption="Sample press kit · fictional artist"
            />,
            <Side
              key="local"
              look={look}
              n="02"
              label="Local business & trades"
              title="Run a trade, shop or workshop?"
              body="Websites and content for new and small businesses that are short on time, built so customers trust you before they call."
              cta="Local business"
              path="/local-business"
              image="/work/wheelers-home.jpg"
              alt="The Wheelers Autoworks website"
              caption="Wheelers Autoworks · website and Reels"
            />,
          ]}
          cues={["Scroll for local business", "Scroll to continue"]}
          shortCues={["Scroll for local", "Scroll on"]}
          skipTo="#work"
        />
      </div>

      <section id="work" className="lk-rule scroll-mt-[72px] py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Work" title="Selected work" side={<a href={lp(look, "/work")} className="lk-link">All work</a>} />
          <div className="mt-10 md:mt-14">
            <CollabRow />
            <WorkRows look={look} list={clientWork} />
          </div>
        </div>
      </section>

      <ReelsBlock />

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead
            label="What I do"
            title="Creative work first. Local business too."
            side={
              <>
                Every price is agreed in writing before anything starts.
                <a href={lp(look, "/services")} className="lk-link mt-2 block">Everything I do</a>
              </>
            }
          />
          <div className="mt-12">
            <ServiceCards look={look} />
          </div>
        </div>
      </section>

      <Steps />

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-10 md:grid-cols-12 md:gap-12">
          <RevealOnScroll className="md:col-span-5">
            <PhotoToCome label="Portrait of Jackson · photo coming" className="aspect-[4/5] w-full" />
          </RevealOnScroll>
          <RevealOnScroll className="md:col-span-6 md:col-start-7 md:self-center">
            <p className="lk-label">About</p>
            <h2 className={`lk-h2 mt-4 ${mid}`}>Hi, I&rsquo;m Jackson.</h2>
            <p className="lk-body mt-6 text-[17px]">{founder.story[0]}</p>
            <a href={lp(look, "/about")} className="lk-btn-ghost mt-8">More about me</a>
          </RevealOnScroll>
        </div>
      </section>

      <FaqSection
        look={look}
        items={[faqSets.general[0], faqSets.general[1], faqSets.general[2], faqSets.creative[0], faqSets.creative[1], faqSets.creative[2]]}
      />

      <ContactBand look={look} />
    </>
  );
}
