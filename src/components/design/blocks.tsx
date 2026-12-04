import Image from "next/image";
import type { ReactNode } from "react";
import ReelsArc from "../ReelsArc";
import RevealOnScroll from "../RevealOnScroll";
import ScrollLine from "../ScrollLine";
import { fanOrder } from "../ReelsShowcase";
import { ScrollDrift } from "./ScrollMotion";
import {
  firstProjectsOffer,
  pressOffer,
  projects,
  
  siteConfig,
  statusLabels,
  testimonials,
  wheelersReelsCount,
  wheelersReelsTotal,
  type FaqItem,
  type Project,
} from "@/lib/data";
import { SERVICES, SIDES, callHref, lp, type Look } from "./site";

// Building blocks shared by every page of the new site. Colours, fonts and corner shapes come
// from the look (src/app/design/looks.css), so the same blocks serve A and C.

export const big = (look: Look) => (look === "a" ? "text-[12vw] md:text-[7.2vw] xl:text-[6.6rem]" : "text-[12vw] md:text-[6.6vw] xl:text-[6rem]");
export const mid = "text-4xl md:text-6xl";

// ------------------------------------------------------------------------------ pictures

export function Brackets() {
  return (
    <>
      <i className="c tl" aria-hidden="true" />
      <i className="c tr" aria-hidden="true" />
      <i className="c bl" aria-hidden="true" />
      <i className="c br" aria-hidden="true" />
    </>
  );
}

// An empty frame that says plainly what goes in it.
export function PhotoToCome({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`lk-photo ${className}`} aria-hidden="true">
      <Brackets />
      <p className="cap lk-label">{label}</p>
    </div>
  );
}

export function MeCard({ className = "" }: { className?: string }) {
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

type Shot = { src: string; w: number; h: number; alt: string };

const SIZES: Record<string, [number, number]> = {
  "/work/beechwood-home.jpg": [1600, 900],
  "/work/beechwood-mobile.jpg": [900, 858],
  "/work/beechwood-why.jpg": [1600, 502],
  "/work/cmbooker-home.jpg": [1600, 900],
  "/work/cmbooker-work.jpg": [1600, 808],
  "/work/wheelers-home.jpg": [1600, 792],
  "/work/wheelers-services.jpg": [1600, 740],
  "/work/video/reel-cam-belt-sharp.jpg": [880, 1564],
  "/work/video/reel-guess-the-car-sharp.jpg": [880, 1564],
  "/work/video/reel-reliable-unreliable-sharp.jpg": [880, 1564],
  "/work/video/reel-rusted-axle-sharp.jpg": [720, 1280],
  "/work/video/reel-simple-job-sharp.jpg": [720, 1280],
};

export function shotsFor(p: Project, max = 4): Shot[] {
  const out: Shot[] = [];
  const add = (src: string, alt: string, w?: number, h?: number) => {
    if (out.some((s) => s.src === src)) return;
    const size = w && h ? [w, h] : SIZES[src];
    if (size) out.push({ src, w: size[0], h: size[1], alt });
  };
  p.gallery?.forEach((g) => add(g.src, g.alt, g.width, g.height));
  p.media?.images.forEach((src) => add(src, `${p.client} website`));
  p.videos?.forEach((v) => add(v.poster, `Reel: ${v.title}`));
  return out.slice(0, max);
}

// ------------------------------------------------------------------------------ headings

export function PageHero({
  look,
  label,
  title,
  intro,
  children,
}: {
  look: Look;
  label: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`relative pb-14 pt-14 md:pb-20 md:pt-24 ${look === "c" ? "lk-glow" : ""}`}>
      <div className="lk-wrap">
        <p className="lk-label lk-rise flex items-center gap-2.5">
          <span className="lk-dot" aria-hidden="true" />
          {label}
        </p>
        <h1 className={`lk-h1 lk-rise mt-6 max-w-6xl [animation-delay:80ms] ${big(look)}`}>{title}</h1>
        {intro && <p className="lk-body lk-rise mt-8 max-w-2xl text-lg [animation-delay:160ms] md:text-xl">{intro}</p>}
        {children && <div className="lk-rise [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ label, title, side, className = "" }: { label: string; title: string; side?: ReactNode; className?: string }) {
  return (
    <RevealOnScroll className={`grid gap-6 md:grid-cols-12 md:items-end ${className}`}>
      <div className="md:col-span-8">
        <p className="lk-label">{label}</p>
        <h2 className={`lk-h2 mt-4 ${mid}`}>{title}</h2>
      </div>
      {side && <div className="lk-body text-sm md:col-span-4 md:justify-self-end">{side}</div>}
    </RevealOnScroll>
  );
}

export function Buttons({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex flex-wrap gap-3">{children}</div>;
}

// Two lines of big words that slide in opposite directions as you scroll past.
export function ScrollBand({ look }: { look: Look }) {
  const names = SERVICES.map((s) => s.name);
  const line = (list: string[]) => (
    <p className={`lk-h2 flex shrink-0 gap-[0.6em] whitespace-nowrap ${look === "a" ? "uppercase" : ""} text-[13vw] md:text-[8vw] xl:text-[7.4rem]`}>
      {list.map((n, i) => (
        <span key={`${n}${i}`} className="flex items-center gap-[0.6em]">
          {n}
          <span aria-hidden="true" className="lk-dot !h-[0.16em] !w-[0.16em]" />
        </span>
      ))}
    </p>
  );
  return (
    <section aria-label="What I do" className="lk-rule overflow-hidden py-14 md:py-20">
      <ScrollDrift direction={-1} distance={220}>
        <div className="-ml-[20vw] flex">{line([...names, ...names])}</div>
      </ScrollDrift>
      <ScrollDrift direction={1} distance={220}>
        <div className="-ml-[60vw] mt-2 flex opacity-30">{line([...names].reverse().concat([...names].reverse()))}</div>
      </ScrollDrift>
      <div className="lk-wrap mt-10 flex justify-end">
        <a href={lp(look, "/services")} className="lk-btn-ghost">
          Everything I do <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------------------ work

export function WorkRows({ look, list, drift = true }: { look: Look; list: Project[]; drift?: boolean }) {
  return (
    <ul>
      {list.map((p, i) => {
        const shots = shotsFor(p);
        const strip = (
          <div className="flex gap-2 md:justify-end">
            {shots.map((s) => (
              <div key={s.src} className="lk-photo relative h-[104px] shrink-0 md:h-[136px]" style={{ aspectRatio: `${s.w} / ${s.h}` }}>
                <Image src={s.src} alt={s.alt} fill sizes="300px" className="object-cover object-top" />
              </div>
            ))}
          </div>
        );
        return (
          <li key={p.slug}>
            <a href={lp(look, `/work/${p.slug}`)} className="lk-row lk-rule group grid gap-4 py-7 md:grid-cols-12 md:items-center md:py-9">
              <div className="md:col-span-4">
                <p className="lk-h3 text-2xl transition-transform duration-300 group-hover:translate-x-1.5">
                  {p.client === "Concept" ? p.industry : p.client}
                </p>
                <p className="lk-label mt-2">{p.client === "Concept" ? p.services.slice(0, 2).join(" · ") : p.industry}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 md:col-span-3">
                {p.status !== "client" && <span className="lk-tag !text-[var(--lk-accent)]">{statusLabels[p.status]}</span>}
                {p.services.slice(0, 2).map((t) => (
                  <span key={t} className="lk-tag">{t}</span>
                ))}
              </div>
              <div className="-mx-5 overflow-hidden px-5 md:col-span-5 md:mx-0 md:px-0">
                {shots.length === 0 ? (
                  <p className="lk-body text-sm md:text-right">{p.description}</p>
                ) : drift ? (
                  <ScrollDrift direction={i % 2 === 0 ? 1 : -1} distance={36}>{strip}</ScrollDrift>
                ) : (
                  strip
                )}
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function CollabRow() {
  return (
    <div className="lk-rule grid gap-4 py-7 md:grid-cols-12 md:items-center md:py-9">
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
    </div>
  );
}

// ------------------------------------------------------------------------------ reels

export function ReelsBlock({ title = "Reels for a local garage." }: { title?: string }) {
  const project = projects.find((p) => p.slug === "wheelers-autoworks");
  if (!project?.videos) return null;
  return (
    <section className="lk-rule overflow-hidden py-20 md:py-28">
      <div className="lk-wrap">
        <SectionHead
          label="Reels"
          title={title}
          side={`${wheelersReelsTotal} combined views on ${wheelersReelsCount} Reels for Wheelers Autoworks. Faults on real cars, explained plainly.`}
        />
        <ReelsArc videos={fanOrder(project.videos)} label={`Reels made for ${project.client}`} />
        <p className="lk-body mt-6 text-xs">{project.metricsNote}</p>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------------------ services

export function ServiceCards({ look, side }: { look: Look; side?: "creative" | "local" | "digital" }) {
  const groups = side ? SIDES.filter((s) => s.id === side) : SIDES;
  return (
    <div className="flex flex-col gap-14">
      {groups.map((group) => (
        <div key={group.id}>
          {!side && (
            <RevealOnScroll className="lk-rule flex items-baseline justify-between gap-4 pt-4">
              <p className="lk-label">{group.name}</p>
              {group.id !== "digital" && (
                <a href={lp(look, group.path)} className="lk-link text-sm">The {group.id === "creative" ? "creative" : "local business"} side</a>
              )}
            </RevealOnScroll>
          )}
          <div className={`mt-6 grid gap-4 ${SERVICES.filter((s) => s.side === group.id).length > 1 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {SERVICES.filter((s) => s.side === group.id).map((s, i) => (
              <RevealOnScroll key={s.slug} delay={i * 70}>
                <a href={lp(look, `/services/${s.slug}`)} className="lk-card lk-lift group flex h-full flex-col justify-between gap-8 p-6 md:p-7">
                  <div>
                    <h3 className="lk-h3 text-2xl">{s.name}</h3>
                    <p className="lk-body mt-3 text-[15px]">{s.short}</p>
                  </div>
                  <span className="lk-label flex items-center gap-2 !text-[var(--lk-fg)]">
                    More <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// The big "What I do" list: one row per service, the name large, sliding on hover.
export function ServiceRows({ look, list = SERVICES, start = 1 }: { look: Look; list?: typeof SERVICES; start?: number }) {
  return (
    <ul>
      {list.map((s, i) => (
        <li key={s.slug}>
          <a href={lp(look, `/services/${s.slug}`)} className="lk-rule group grid items-baseline gap-3 py-7 md:grid-cols-12 md:gap-8 md:py-9">
            <span className="lk-label md:col-span-1">{String(start + i).padStart(2, "0")}</span>
            <span className={`lk-h2 text-[10vw] transition-transform duration-500 group-hover:translate-x-3 md:col-span-6 md:text-[4.6vw] xl:text-[4.2rem] ${look === "a" ? "uppercase" : ""}`}>
              {s.name}
            </span>
            <span className="lk-body text-[15px] md:col-span-4">{s.short}</span>
            <span aria-hidden="true" className="hidden text-2xl transition-transform duration-300 group-hover:translate-x-1 md:col-span-1 md:block md:justify-self-end">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// A numbered list of what's included, in two columns on a wide screen.
export function Included({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-x-10 md:grid-cols-2">
      {items.map((item, i) => {
        const [head, ...rest] = item.split(": ");
        return (
          <li key={item} className="lk-rule flex gap-5 py-5">
            <span className="lk-label pt-1">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="lk-h3 block text-lg">{rest.length ? head : item}</span>
              {rest.length > 0 && <span className="lk-body mt-1 block text-[15px]">{rest.join(": ")}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

// The three creative lanes: who each is for and what a first project covers. No prices yet.
export function Lanes() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {firstProjectsOffer.tracks.map((t, i) => (
        <RevealOnScroll key={t.slug} delay={i * 80}>
          <article className="lk-card flex h-full flex-col overflow-hidden">
            <PhotoToCome label={`${t.who} · photo coming`} className="aspect-[4/3] w-full !rounded-none" />
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <p className="lk-label">{t.who}</p>
              <h3 className="lk-h3 mt-3 text-2xl">{t.title}</h3>
              <ul className="lk-body mt-5 flex flex-col gap-2 text-[15px]">
                {t.included.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span aria-hidden="true" className="lk-dot mt-[0.55em] shrink-0" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </RevealOnScroll>
      ))}
    </div>
  );
}

// The sample press kit (a made-up DJ), labelled as a sample everywhere.
export function PressKitSample() {
  const s = pressOffer.sample;
  return (
    <div className="grid gap-10 md:grid-cols-12 md:items-center">
      <RevealOnScroll className="md:col-span-7">
        <a href={s.plain.page} target="_blank" rel="noopener noreferrer" className="lk-photo relative block aspect-[4/3]" data-cursor="Open">
          <Image src={s.plain.image} alt={s.plain.alt} fill sizes="(min-width: 768px) 55vw, 92vw" className="object-cover object-top" />
          <span className="lk-label absolute bottom-3 left-3 bg-[var(--lk-bg)] px-2.5 py-1.5 !text-[var(--lk-fg)]">{s.label}</span>
        </a>
      </RevealOnScroll>
      <RevealOnScroll className="md:col-span-5">
        <p className="lk-label">{s.label}</p>
        <h3 className="lk-h2 mt-4 text-4xl md:text-5xl">{s.title}</h3>
        <p className="lk-body mt-5 text-[15px]">{s.text}</p>
        <Buttons>
          <a href={s.plain.page} target="_blank" rel="noopener noreferrer" className="lk-btn">Open the sample</a>
          <a href={s.notes.page} target="_blank" rel="noopener noreferrer" className="lk-btn-ghost">With notes</a>
          <a href={s.plain.pdf} target="_blank" rel="noopener noreferrer" className="lk-btn-ghost">PDF</a>
        </Buttons>
      </RevealOnScroll>
    </div>
  );
}

// Frames for the photography, each saying what will go in it.
export function PhotoFrames() {
  const frames = ["Portrait", "Press & promo", "Lookbook", "Behind the scenes"];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {frames.map((f, i) => (
        <RevealOnScroll key={f} delay={i * 70}>
          <PhotoToCome label={`${f} · photo coming`} className={`w-full ${i % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/5] md:mt-12"}`} />
        </RevealOnScroll>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------------------ process

const STEPS = [
  { title: "A short call", text: "Tell me what you're working on. No jargon and no pitch deck." },
  { title: "A plan and a price, in writing", text: "Scope, timeline and price agreed before anything starts." },
  { title: "Shoot, build, launch", text: "I make it, you review it, and nothing goes public without your OK." },
];

export function Steps({ title = "Three steps, and you approve every one." }: { title?: string }) {
  return (
    <section className="lk-rule py-20 md:py-28">
      <div className="lk-wrap">
        <SectionHead label="How it works" title={title} />
        <ScrollLine className="relative mt-14">
          <span aria-hidden="true" className="lk-line-track absolute left-0 right-0 top-[19px] hidden h-px md:block" />
          <span aria-hidden="true" className="lk-line-fill scroll-line-h absolute left-0 right-0 top-[18px] hidden h-[3px] rounded-full md:block" />
          <span aria-hidden="true" className="lk-line-track absolute bottom-0 left-[19px] top-0 w-px md:hidden" />
          <span aria-hidden="true" className="lk-line-fill scroll-line-v absolute bottom-0 left-[18px] top-0 w-[3px] rounded-full md:hidden" />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative pl-16 md:pl-0 md:pt-16">
                <span aria-hidden="true" className="lk-label absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--lk-accent)] bg-[var(--lk-bg)] !text-[var(--lk-fg)]">
                  0{i + 1}
                </span>
                <RevealOnScroll delay={i * 90}>
                  <h3 className="lk-h3 text-2xl">{step.title}</h3>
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

// ------------------------------------------------------------------------------ proof

export function Testimonial({ project }: { project: string }) {
  const t = testimonials.find((x) => x.project === project);
  if (!t) return null;
  return (
    <RevealOnScroll>
      <figure className="lk-rule pt-8">
        <blockquote className="lk-h3 max-w-4xl text-2xl leading-snug md:text-3xl">&ldquo;{t.quote}&rdquo;</blockquote>
        <figcaption className="lk-label mt-6">
          {t.business} · {t.detail}
        </figcaption>
      </figure>
    </RevealOnScroll>
  );
}

// ------------------------------------------------------------------------------ FAQ

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.question} className="lk-faq lk-rule">
          <summary className="flex items-center justify-between gap-6 py-5">
            <span className="lk-h3 text-lg md:text-xl">{item.question}</span>
            <span aria-hidden="true" className="plus text-2xl leading-none text-[var(--lk-muted-strong)]">+</span>
          </summary>
          <p className="lk-body max-w-2xl pb-6 text-[15px]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ look, items, title = "Good questions." }: { look: Look; items: FaqItem[]; title?: string }) {
  return (
    <section className="lk-rule py-20 md:py-28">
      <div className="lk-wrap grid gap-10 md:grid-cols-12">
        <RevealOnScroll className="md:col-span-4">
          <p className="lk-label">FAQ</p>
          <h2 className="lk-h2 mt-4 text-4xl md:text-5xl">{title}</h2>
          <a href={lp(look, "/faq")} className="lk-link mt-6 inline-block text-sm">All questions</a>
        </RevealOnScroll>
        <div className="md:col-span-8">
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------------------ contact

export function ContactBand({ look, title = "Got something in mind?" }: { look: Look; title?: string }) {
  return (
    <section className="lk-rule py-24 md:py-36">
      <div className="lk-wrap">
        <RevealOnScroll>
          <h2 className={`lk-h2 max-w-5xl ${look === "a" ? "text-[12vw] md:text-[7vw] xl:text-[6.6rem]" : "text-[12vw] md:text-[6.4vw] xl:text-[6rem]"}`}>{title}</h2>
          <p className="lk-body mt-8 max-w-xl text-lg">
            Tell me what you&rsquo;re making and where it needs to land. I&rsquo;ll come back within one to two working
            days.
          </p>
          <Buttons>
            <a href={lp(look, "/contact")} className="lk-btn">Start a project</a>
            <a href={callHref(look)} className="lk-btn-ghost">Schedule a call</a>
            <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="lk-btn-ghost">
              WhatsApp {siteConfig.phone}
            </a>
          </Buttons>
        </RevealOnScroll>
      </div>
    </section>
  );
}
