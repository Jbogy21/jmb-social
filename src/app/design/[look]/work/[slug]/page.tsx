import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReelsArc from "@/components/ReelsArc";
import RevealOnScroll from "@/components/RevealOnScroll";
import { fanOrder } from "@/components/ReelsShowcase";
import { ScrollDrift } from "@/components/design/ScrollMotion";
import { Buttons, ContactBand, PageHero, SectionHead, Testimonial, mid, shotsFor } from "@/components/design/blocks";
import { lp, type Look } from "@/components/design/site";
import { projects, statusLabels } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: `${p?.client ?? "Work"} (preview)` };
}

export default async function CaseStudy({ params }: { params: Promise<{ look: string; slug: string }> }) {
  const { look: lookParam, slug } = await params;
  const look = lookParam as Look;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const shots = shotsFor(p, 6).filter((s) => !s.src.includes("/video/"));
  const [lead, ...rest] = shots;
  const label = p.status === "client" ? p.industry : `${statusLabels[p.status]} · ${p.industry}`;

  return (
    <>
      <PageHero look={look} label={label} title={p.title} intro={p.description}>
        <Buttons>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="lk-btn">
              Visit the live site <span aria-hidden="true">↗</span>
            </a>
          )}
          <a href={lp(look, "/work")} className="lk-btn-ghost">All work</a>
        </Buttons>
      </PageHero>

      {p.status === "concept" && (
        <div className="lk-wrap">
          <p className="lk-card lk-body flex items-start gap-3 p-5 text-[15px]">
            <span className="lk-dot mt-[0.5em] shrink-0" aria-hidden="true" />
            This is a concept, not client work. It shows how I&rsquo;d approach the problem; the business and the details are
            made up.
          </p>
        </div>
      )}

      {lead && (
        <section className="pb-6">
          <div className="lk-wrap">
            <RevealOnScroll>
              <div className="lk-photo relative w-full" style={{ aspectRatio: `${lead.w} / ${lead.h}` }}>
                <Image src={lead.src} alt={lead.alt} fill priority sizes="(min-width: 1280px) 1200px, 94vw" className="object-cover object-top" />
              </div>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {p.metrics && (
        <section className="py-14 md:py-20">
          <div className="lk-wrap">
            <div className="grid gap-8 md:grid-cols-12">
              {p.metrics.map((m) => (
                <RevealOnScroll key={m.label} className="lk-rule pt-6 md:col-span-4">
                  <p className={`lk-h1 ${look === "a" ? "text-7xl md:text-8xl" : "text-7xl md:text-8xl"}`}>{m.value}</p>
                  <p className="lk-label mt-3">{m.label}</p>
                </RevealOnScroll>
              ))}
            </div>
            {p.metricsNote && <p className="lk-body mt-6 text-xs">{p.metricsNote}</p>}
          </div>
        </section>
      )}

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-12 md:grid-cols-12">
          <RevealOnScroll className="md:col-span-5">
            <p className="lk-label">The brief</p>
            <p className="lk-h3 mt-5 text-2xl leading-snug md:text-[1.7rem]">{p.brief}</p>
          </RevealOnScroll>
          <RevealOnScroll className="md:col-span-6 md:col-start-7" delay={90}>
            <p className="lk-label">The approach</p>
            <p className="lk-body mt-5 text-[17px]">{p.approach}</p>
          </RevealOnScroll>
        </div>
      </section>

      {p.videos && p.videos.length > 0 && (
        <section className="lk-rule overflow-hidden py-20 md:py-28">
          <div className="lk-wrap">
            <SectionHead label="Reels" title="Faults on real cars, explained plainly." side="Hover or swipe the arch, then pick one to play." />
            <ReelsArc videos={fanOrder(p.videos)} label={`Reels made for ${p.client}`} />
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="lk-rule overflow-hidden py-20 md:py-28">
          <div className="lk-wrap">
            <p className="lk-label">More of the build</p>
          </div>
          <ScrollDrift direction={-1} distance={80} className="mt-10">
            <div className="flex gap-4 pl-[6vw]">
              {rest.map((s) => (
                <div key={s.src} className="lk-photo relative h-[46vw] max-h-[460px] shrink-0 md:h-[30vw]" style={{ aspectRatio: `${s.w} / ${s.h}` }}>
                  <Image src={s.src} alt={s.alt} fill sizes="70vw" className="object-cover object-top" />
                </div>
              ))}
            </div>
          </ScrollDrift>
        </section>
      )}

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="lk-label">What was made</p>
            <h2 className={`lk-h2 mt-4 ${mid}`}>The work.</h2>
            <div className="mt-8 flex flex-wrap gap-1.5">
              {p.services.map((t) => (
                <span key={t} className="lk-tag">{t}</span>
              ))}
            </div>
            {p.tools.length > 0 && <p className="lk-label mt-6">Built with {p.tools.join(" · ")}</p>}
          </div>
          <ol className="md:col-span-6 md:col-start-7">
            {p.deliverables.map((d, i) => (
              <li key={d} className="lk-rule flex gap-5 py-4">
                <span className="lk-label pt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="lk-h3 text-lg">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-6">
        <div className="lk-wrap">
          <Testimonial project={p.slug} />
        </div>
      </section>

      <section className="lk-rule mt-14">
        <a href={lp(look, `/work/${next.slug}`)} className="group block py-16 md:py-24">
          <div className="lk-wrap">
            <p className="lk-label">Next project</p>
            <p className={`lk-h1 mt-5 transition-transform duration-500 group-hover:translate-x-3 ${look === "a" ? "text-[11vw] md:text-[6.6vw] xl:text-[6rem]" : "text-[11vw] md:text-[6vw] xl:text-[5.6rem]"}`}>
              {next.client === "Concept" ? next.industry : next.client} <span aria-hidden="true">→</span>
            </p>
          </div>
        </a>
      </section>

      <ContactBand look={look} />
    </>
  );
}
