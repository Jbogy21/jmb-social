import Image from "next/image";
import Link from "next/link";
import ChapterStage from "../ChapterStage";
import ReelsArc from "../ReelsArc";
import RevealOnScroll from "../RevealOnScroll";
import ScrollLine from "../ScrollLine";
import { fanOrder } from "../ReelsShowcase";
import {
  faqSets,
  founder,
  projects,
  scheduleCallHref,
  siteConfig,
  wheelersReelsCount,
  wheelersReelsTotal,
} from "@/lib/data";

// One page structure, three looks (A Studio, B Paper, C Night), so the comparison is only about
// the design. Fewer sections, fewer words and fewer effects than the current site; the work and
// the person do the talking. Kept from the current site: the pinned scroll between the two
// sides, the drawn scroll line, the Reels arch and the camera cursor.

export type Look = "a" | "b" | "c";

export const LOOKS: { id: Look; name: string; note: string }[] = [
  { id: "a", name: "Studio", note: "Dark, one Swiss grotesk, work first" },
  { id: "b", name: "Paper", note: "Light, editorial serif" },
  { id: "c", name: "Night", note: "Today's site, stripped back" },
];

type Shot = { src: string; w: number; h: number; alt: string };

const WORK: { slug: string; name: string; place: string; tags: string[]; note?: string; shots: Shot[] }[] = [
  {
    slug: "wheelers-autoworks",
    name: "Wheelers Autoworks",
    place: "Garage · Cowfold",
    tags: ["Website", "Reels", "Social"],
    shots: [
      { src: "/work/wheelers-home.jpg", w: 1600, h: 792, alt: "The Wheelers Autoworks website" },
      { src: "/work/video/reel-cam-belt-sharp.jpg", w: 880, h: 1564, alt: "Reel: VW cam belt" },
      { src: "/work/video/reel-guess-the-car-sharp.jpg", w: 880, h: 1564, alt: "Reel: Guess the car" },
      { src: "/work/video/reel-simple-job-sharp.jpg", w: 720, h: 1280, alt: "Reel: Simple job gone wrong" },
    ],
  },
  {
    slug: "c-m-booker",
    name: "C M Booker",
    place: "Furniture restoration · London & Surrey",
    tags: ["Website"],
    note: "Family business",
    shots: [
      { src: "/work/cmbooker-home.jpg", w: 1600, h: 900, alt: "The C M Booker website" },
      { src: "/work/cmbooker-work.jpg", w: 1600, h: 808, alt: "C M Booker restoration work page" },
    ],
  },
  {
    slug: "beechwood-tree-care",
    name: "Beechwood Tree Care",
    place: "Tree care & landscaping · West Sussex",
    tags: ["Website"],
    shots: [
      { src: "/work/beechwood-home.jpg", w: 1600, h: 900, alt: "The Beechwood Tree Care website" },
      { src: "/work/beechwood-mobile.jpg", w: 900, h: 858, alt: "Beechwood on a phone" },
    ],
  },
];

const STEPS = [
  { title: "A short call", text: "Tell me what you're working on. No jargon and no pitch deck." },
  { title: "A plan and a price, in writing", text: "Scope, timeline and price agreed before anything starts." },
  { title: "Shoot, build, launch", text: "I make it, you review it, and nothing goes public without your OK." },
];

const HOME_FAQS = [
  faqSets.general[0],
  faqSets.general[1],
  faqSets.general[2],
  faqSets.creative[0],
  faqSets.creative[1],
  faqSets.creative[2],
];

const ANCHORS = [
  { label: "Work", href: "#work" },
  { label: "Creative", href: "#sides" },
  { label: "Local business", href: "#sides" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

function Brackets() {
  return (
    <>
      <i className="c tl" aria-hidden="true" />
      <i className="c tr" aria-hidden="true" />
      <i className="c bl" aria-hidden="true" />
      <i className="c br" aria-hidden="true" />
    </>
  );
}

// An empty picture frame that says plainly what goes there.
function PhotoToCome({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`lk-photo ${className}`} aria-hidden="true">
      <Brackets />
      <p className="cap lk-label">{label}</p>
    </div>
  );
}

// The small "this is me" card: the slot for the Hi, I'm Jackson video.
function MeCard({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <PhotoToCome label="Hi, I'm Jackson · video coming" className="aspect-[4/5] w-full" />
      <figcaption className="lk-label mt-2.5 flex items-center gap-2">
        <span className="lk-dot" aria-hidden="true" />
        This is me
      </figcaption>
    </figure>
  );
}

function Header({ look }: { look: Look }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--lk-line)] bg-[var(--lk-bg)]/95 backdrop-blur">
      <div className="lk-wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className={`lk-h3 text-lg ${look === "a" ? "uppercase tracking-tight" : ""} ${look === "b" ? "text-2xl" : ""}`}>
          JMB Social
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-[14px] md:flex">
          {ANCHORS.map((a) => (
            <a key={a.label} href={a.href} className="text-[var(--lk-muted-strong)] transition-colors hover:text-[var(--lk-fg)]">
              {a.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="lk-btn !px-4 !py-2.5 !text-[13px]">
          Start a project
        </a>
      </div>
    </header>
  );
}

function Hero({ look }: { look: Look }) {
  const intro =
    "Creative direction, PR and photography for models, fashion brands, musicians and DJs. Websites and content for local businesses. I'm Jackson, and I do the work myself.";
  const buttons = (
    <div className="mt-7 flex flex-wrap gap-3">
      <a href="#contact" className="lk-btn">Start a project</a>
      <a href={scheduleCallHref()} className="lk-btn-ghost">Schedule a call</a>
    </div>
  );
  const doors = (
    <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
      {[
        ["01", "Creative, PR & photography"],
        ["02", "Local business & trades"],
      ].map(([n, t]) => (
        <a key={n} href="#sides" className="lk-rule group flex items-baseline justify-between gap-4 py-4">
          <span className="flex items-baseline gap-4">
            <span className="lk-label">{n}</span>
            <span className={`lk-h3 ${look === "b" ? "text-2xl" : "text-lg"}`}>{t}</span>
          </span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      ))}
    </div>
  );

  if (look === "a") {
    return (
      <section id="top" className="lk-wrap flex min-h-[calc(100svh-72px)] flex-col justify-between gap-12 pb-8 pt-10 md:pt-14">
        <div className="flex items-start justify-between gap-6">
          <p className="lk-label flex items-center gap-2.5">
            <span className="lk-dot" aria-hidden="true" />
            {siteConfig.descriptor} · Billingshurst, West Sussex
          </p>
          <MeCard className="hidden w-40 md:block lg:w-48" />
        </div>
        <div className="grid items-end gap-8 md:grid-cols-12">
          <h1 className="lk-h1 text-[15vw] md:col-span-8 md:text-[9.4vw] xl:text-[8.6rem]">Be impossible to ignore.</h1>
          <div className="md:col-span-4">
            <p className="lk-body text-[17px]">{intro}</p>
            {buttons}
          </div>
        </div>
        {doors}
      </section>
    );
  }

  if (look === "b") {
    return (
      <section id="top" className="lk-wrap pb-10 pt-10 md:pt-16">
        <div className="lk-rule flex flex-wrap justify-between gap-3 pt-4">
          <p className="lk-label">{siteConfig.descriptor}</p>
          <p className="lk-label">Billingshurst, West Sussex</p>
        </div>
        <h1 className="lk-h1 mt-10 text-[17vw] md:mt-14 md:text-[11.5vw] xl:text-[10.5rem]">
          Be impossible
          <br />
          to ignore.
        </h1>
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="lk-body text-lg">{intro}</p>
            {buttons}
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="lk-label mb-2">Contents</p>
            {doors}
            <a href="#work" className="lk-rule group flex items-baseline justify-between gap-4 py-4">
              <span className="flex items-baseline gap-4">
                <span className="lk-label">03</span>
                <span className="lk-h3 text-2xl">Selected work</span>
              </span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" className="lk-glow">
      <div className="lk-wrap grid min-h-[calc(100svh-72px)] content-between gap-12 pb-8 pt-12 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-8">
          <p className="lk-label flex items-center gap-2.5">
            <span className="lk-dot" aria-hidden="true" />
            Billingshurst, West Sussex
          </p>
          <h1 className="lk-h1 mt-8 text-[15vw] md:text-[8.4vw] xl:text-[7.6rem]">Be impossible to ignore.</h1>
          <p className="lk-body mt-8 max-w-xl text-lg">{intro}</p>
          {buttons}
        </div>
        <div className="hidden md:col-span-3 md:col-start-10 md:block md:self-center">
          <MeCard />
        </div>
        <div className="md:col-span-12">{doors}</div>
      </div>
    </section>
  );
}

function Side({
  n,
  label,
  title,
  body,
  cta,
  href,
  visual,
}: {
  n: string;
  label: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  visual: React.ReactNode;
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
        <a href={href} className="lk-btn mt-5 md:mt-8">
          {cta} <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="relative order-1 max-h-[15rem] min-h-[7rem] w-full flex-1 md:order-2 md:col-span-6 md:h-[min(62svh,34rem)] md:max-h-none md:flex-none">
        {visual}
      </div>
    </div>
  );
}

function Sides() {
  const creative = (
    <Side
      n="01"
      label="Creative, PR & photography"
      title="Building a name in fashion, music or modelling?"
      body="Portfolios, press kits, launch pages, photography and video that give your work somewhere to land."
      cta="The creative side"
      href="/creative"
      visual={
        <div className="lk-photo absolute inset-0">
          <Image
            src="/samples/press-kit/ember-night-press-kit.png"
            alt="A sample press kit for a fictional artist"
            fill
            sizes="(min-width: 768px) 45vw, 92vw"
            className="object-cover object-top"
          />
          <span className="lk-label absolute bottom-3 left-3 bg-[var(--lk-bg)] px-2.5 py-1.5 !text-[var(--lk-fg)]">
            Sample press kit · fictional artist
          </span>
        </div>
      }
    />
  );
  const local = (
    <Side
      n="02"
      label="Local business & trades"
      title="Run a trade, shop or workshop?"
      body="Websites and content for new and small businesses that are short on time, built so customers trust you before they call."
      cta="Local business"
      href="/local-business"
      visual={
        <div className="lk-photo absolute inset-0">
          <Image
            src="/work/wheelers-home.jpg"
            alt="The Wheelers Autoworks website"
            fill
            sizes="(min-width: 768px) 45vw, 92vw"
            className="object-cover object-left-top"
          />
          <span className="lk-label absolute bottom-3 left-3 bg-[var(--lk-bg)] px-2.5 py-1.5 !text-[var(--lk-fg)]">
            Wheelers Autoworks · website and Reels
          </span>
        </div>
      }
    />
  );
  return (
    <div id="sides" className="scroll-mt-[72px]">
      <ChapterStage
        id="sides-stage"
        chapters={[creative, local]}
        cues={["Scroll for local business", "Scroll to continue"]}
        shortCues={["Scroll for local", "Scroll on"]}
        skipTo="#work"
      />
    </div>
  );
}

function Work({ look }: { look: Look }) {
  return (
    <section id="work" className="lk-rule scroll-mt-[72px] py-20 md:py-28">
      <div className="lk-wrap">
        <RevealOnScroll className="flex items-end justify-between gap-6">
          <h2 className={`lk-h2 ${look === "b" ? "text-6xl md:text-8xl" : "text-5xl md:text-7xl"}`}>Selected work</h2>
          <Link href="/work" className="lk-link shrink-0 text-sm">All work</Link>
        </RevealOnScroll>

        <ul className="mt-10 md:mt-14">
          <RevealOnScroll>
            <li className="lk-rule grid gap-4 py-7 md:grid-cols-12 md:items-center md:py-9">
              <div className="md:col-span-4">
                <p className="lk-h3 text-2xl">First creative collaboration</p>
                <p className="lk-label mt-2">Model · portfolio and Instagram</p>
              </div>
              <div className="flex flex-wrap gap-1.5 md:col-span-3">
                <span className="lk-tag">Photography</span>
                <span className="lk-tag">Portfolio</span>
              </div>
              <p className="lk-body flex items-center gap-2.5 text-sm md:col-span-5 md:justify-end">
                <span className="lk-dot" aria-hidden="true" />
                In production. The photos go up once they&rsquo;re final and approved.
              </p>
            </li>
          </RevealOnScroll>
          {WORK.map((p) => (
            <RevealOnScroll key={p.slug}>
              <li className="lk-rule grid gap-4 py-7 md:grid-cols-12 md:items-center md:py-9">
                <div className="md:col-span-4">
                  <a href={`/work/${p.slug}`} className="lk-h3 text-2xl hover:underline">
                    {p.name}
                  </a>
                  <p className="lk-label mt-2">
                    {p.place}
                    {p.note ? ` · ${p.note}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 md:col-span-3">
                  {p.tags.map((t) => (
                    <span key={t} className="lk-tag">{t}</span>
                  ))}
                </div>
                <div className="-mx-5 overflow-x-auto md:col-span-5 md:mx-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex gap-2 px-5 md:justify-end md:px-0">
                    {p.shots.map((s) => (
                      <div
                        key={s.src}
                        className="lk-photo relative h-[110px] shrink-0 md:h-[132px]"
                        style={{ aspectRatio: `${s.w} / ${s.h}` }}
                      >
                        <Image src={s.src} alt={s.alt} fill sizes="300px" className="object-cover object-top" />
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </RevealOnScroll>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reels({ look }: { look: Look }) {
  const project = projects.find((p) => p.slug === "wheelers-autoworks");
  if (!project?.videos) return null;
  return (
    <section className="lk-rule overflow-hidden py-20 md:py-28">
      <div className="lk-wrap">
        <RevealOnScroll className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="lk-label">Reels</p>
            <h2 className={`lk-h2 mt-4 ${look === "b" ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl"}`}>
              Reels for a local garage.
            </h2>
          </div>
          <p className="lk-body text-sm md:col-span-4">
            {wheelersReelsTotal} combined views on {wheelersReelsCount} Reels for Wheelers Autoworks.
            Faults on real cars, explained plainly.
          </p>
        </RevealOnScroll>
        <ReelsArc videos={fanOrder(project.videos)} label={`Reels made for ${project.client}`} />
        <p className="lk-label mt-6 normal-case tracking-normal">{project.metricsNote}</p>
      </div>
    </section>
  );
}

function Services({ look }: { look: Look }) {
  const lanes = [
    {
      title: "Creative, PR & photography",
      items: ["Portfolios and comp cards", "Press kits and introductions", "Photography and video", "Launch, release and event pages"],
      href: "/creative",
    },
    {
      title: "Local business",
      items: ["Websites, new or redone", "Content and Reels", "Google Business Profile and reviews", "Paid social (taking first clients)"],
      href: "/local-business",
    },
  ];
  return (
    <section id="services" className="lk-rule scroll-mt-[72px] py-20 md:py-28">
      <div className="lk-wrap">
        <RevealOnScroll>
          <p className="lk-label">What I do</p>
          <h2 className={`lk-h2 mt-4 max-w-4xl ${look === "b" ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl"}`}>
            Creative work first. Local business too.
          </h2>
        </RevealOnScroll>
        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
          {lanes.map((lane, i) => (
            <RevealOnScroll key={lane.title} delay={i * 80}>
              <div className={`h-full ${look === "b" ? "lk-rule pt-6" : "lk-card p-6 md:p-8"}`}>
                <h3 className={`lk-h3 ${look === "b" ? "text-3xl" : "text-2xl"}`}>{lane.title}</h3>
                <ul className="mt-6">
                  {lane.items.map((item) => (
                    <li key={item} className="lk-rule flex items-center gap-3 py-3 text-[15px]">
                      <span className="lk-dot" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href={lane.href} className="lk-link mt-6 inline-block text-sm">More on this →</a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        <p className="lk-body mt-8 max-w-2xl text-sm">
          Bigger builds, like apps and AI tools, are quoted per project. Every price is agreed in
          writing before anything starts.{" "}
          <a href="/services" className="lk-link">Services and prices</a>
        </p>
      </div>
    </section>
  );
}

function HowItWorks({ look }: { look: Look }) {
  return (
    <section className="lk-rule py-20 md:py-28">
      <div className="lk-wrap">
        <RevealOnScroll>
          <p className="lk-label">How it works</p>
          <h2 className={`lk-h2 mt-4 max-w-3xl ${look === "b" ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl"}`}>
            Three steps, and you approve every one.
          </h2>
        </RevealOnScroll>
        <ScrollLine className="relative mt-14">
          <span aria-hidden="true" className="lk-line-track absolute left-0 right-0 top-[19px] hidden h-px md:block" />
          <span aria-hidden="true" className="lk-line-fill scroll-line-h absolute left-0 right-0 top-[18px] hidden h-[3px] rounded-full md:block" />
          <span aria-hidden="true" className="lk-line-track absolute bottom-0 left-[19px] top-0 w-px md:hidden" />
          <span aria-hidden="true" className="lk-line-fill scroll-line-v absolute bottom-0 left-[18px] top-0 w-[3px] rounded-full md:hidden" />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative pl-16 md:pl-0 md:pt-16">
                <span
                  aria-hidden="true"
                  className="lk-label absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--lk-accent)] bg-[var(--lk-bg)] !text-[var(--lk-fg)]"
                >
                  0{i + 1}
                </span>
                <RevealOnScroll delay={i * 90}>
                  <h3 className={`lk-h3 ${look === "b" ? "text-3xl" : "text-2xl"}`}>{step.title}</h3>
                  <p className="lk-body mt-3 max-w-xs text-sm">{step.text}</p>
                </RevealOnScroll>
              </li>
            ))}
          </ol>
        </ScrollLine>
      </div>
    </section>
  );
}

function About({ look }: { look: Look }) {
  return (
    <section id="about" className="lk-rule scroll-mt-[72px] py-20 md:py-28">
      <div className="lk-wrap grid gap-10 md:grid-cols-12 md:gap-12">
        <RevealOnScroll className="md:col-span-5">
          <PhotoToCome label="Portrait of Jackson · photo coming" className="aspect-[4/5] w-full" />
        </RevealOnScroll>
        <RevealOnScroll className="md:col-span-6 md:col-start-7 md:self-center">
          <p className="lk-label">About</p>
          <h2 className={`lk-h2 mt-4 ${look === "b" ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl"}`}>
            Hi, I&rsquo;m Jackson.
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            <p className="lk-body text-[17px]">{founder.story[0]}</p>
            <p className="lk-body text-[17px]">{founder.story[1]}</p>
          </div>
          {look === "b" && <MeCard className="mt-8 w-40" />}
          <a href="/about" className="lk-link mt-8 inline-block text-sm">More about me</a>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function Faq({ look }: { look: Look }) {
  return (
    <section id="faq" className="lk-rule scroll-mt-[72px] py-20 md:py-28">
      <div className="lk-wrap grid gap-10 md:grid-cols-12">
        <RevealOnScroll className="md:col-span-4">
          <p className="lk-label">FAQ</p>
          <h2 className={`lk-h2 mt-4 ${look === "b" ? "text-5xl md:text-6xl" : "text-4xl md:text-5xl"}`}>Good questions.</h2>
          <a href="/services#faq" className="lk-link mt-6 inline-block text-sm">More questions</a>
        </RevealOnScroll>
        <div className="md:col-span-8">
          {HOME_FAQS.map((item) => (
            <details key={item.question} className="lk-faq lk-rule">
              <summary className="flex items-center justify-between gap-6 py-5">
                <span className={`lk-h3 ${look === "b" ? "text-2xl" : "text-lg md:text-xl"}`}>{item.question}</span>
                <span aria-hidden="true" className="plus text-2xl leading-none text-[var(--lk-muted-strong)]">+</span>
              </summary>
              <p className="lk-body max-w-2xl pb-6 text-[15px]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ look }: { look: Look }) {
  return (
    <section id="contact" className="lk-rule scroll-mt-[72px] py-24 md:py-36">
      <div className="lk-wrap">
        <RevealOnScroll>
          <h2 className={`lk-h2 max-w-5xl ${look === "b" ? "text-[14vw] md:text-[9vw] xl:text-[8.5rem]" : "text-[12vw] md:text-[7vw] xl:text-[6.6rem]"}`}>
            Got something in mind?
          </h2>
          <p className="lk-body mt-8 max-w-xl text-lg">
            Tell me what you&rsquo;re making and where it needs to land. I&rsquo;ll come back within one to
            two working days.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/contact" className="lk-btn">Start a project</a>
            <a href={scheduleCallHref()} className="lk-btn-ghost">Schedule a call</a>
            <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="lk-btn-ghost">
              WhatsApp {siteConfig.phone}
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function Footer({ look }: { look: Look }) {
  return (
    <footer className="lk-rule pb-28 pt-10">
      <div className="lk-wrap grid gap-6 text-sm md:grid-cols-4">
        <div>
          <p className={`lk-h3 text-lg ${look === "a" ? "uppercase" : ""}`}>JMB Social</p>
          <p className="lk-label mt-2">{siteConfig.descriptor}</p>
        </div>
        <p className="lk-body">Billingshurst, West Sussex. Working across Sussex, Surrey and London.</p>
        <p className="lk-body">
          <a href={`mailto:${siteConfig.email}`} className="lk-link">{siteConfig.email}</a>
          <br />
          <a href={siteConfig.phoneHref} className="lk-link">{siteConfig.phone}</a>
        </p>
        <p className="lk-body">
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="lk-link">Instagram</a>
          {siteConfig.social.linkedin && (
            <>
              {" · "}
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="lk-link">LinkedIn</a>
            </>
          )}
        </p>
      </div>
    </footer>
  );
}

// Preview-only: switch between the three looks.
function Switcher({ look }: { look: Look }) {
  return (
    <nav
      aria-label="Design options"
      className="lk-switch fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1 rounded-full p-1 text-[12px] shadow-2xl"
    >
      <span className="hidden px-3 opacity-70 sm:inline">Design</span>
      {LOOKS.map((l) => (
        <a
          key={l.id}
          href={`/design/${l.id}`}
          aria-current={l.id === look ? "page" : undefined}
          title={l.note}
          className="whitespace-nowrap rounded-full px-3 py-2 font-semibold transition-opacity hover:opacity-80"
        >
          {l.id.toUpperCase()}
          <span className="hidden sm:inline"> · {l.name}</span>
        </a>
      ))}
      <Link href="/" className="whitespace-nowrap rounded-full px-3 py-2 opacity-70 hover:opacity-100">
        Today<span className="hidden sm:inline">&rsquo;s site</span>
      </Link>
    </nav>
  );
}

export default function DesignPreview({ look, fontClass }: { look: Look; fontClass: string }) {
  return (
    <div data-look={look} className={`look look-${look} ${fontClass}`}>
      <Header look={look} />
      <Hero look={look} />
      <Sides />
      <Work look={look} />
      <Reels look={look} />
      <Services look={look} />
      <HowItWorks look={look} />
      <About look={look} />
      <Faq look={look} />
      <Contact look={look} />
      <Footer look={look} />
      <Switcher look={look} />
    </div>
  );
}
