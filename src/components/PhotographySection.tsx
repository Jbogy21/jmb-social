import Link from "next/link";
import SectionLabel from "./SectionLabel";
import RevealOnScroll from "./RevealOnScroll";
import RiseHeading from "./RiseHeading";
import PhotoSlot from "./PhotoSlot";
import { Button } from "./Button";
import { creativePhotos } from "@/lib/data";

// Photography as a lane in its own right (the anchor is #photography). Pictures are designed
// placeholders until real ones are added to `creativePhotos.photography` in src/lib/data.ts, and
// a picture of a person only goes in once they have agreed in writing.
const lanes = [
  {
    key: "portrait" as const,
    title: "Portrait & portfolio shoots",
    text: "Model portfolios, comp cards and personal-brand portraits, shot and edited by me.",
    ghost: "Portrait",
    tone: "a" as const,
  },
  {
    key: "press" as const,
    title: "Press & promo photos",
    text: "Press-ready photos for artists, DJs and brands, with the credit line and files a promoter needs.",
    ghost: "Press",
    tone: "b" as const,
  },
  {
    key: "lookbook" as const,
    title: "Lookbook & campaign imagery",
    text: "Images for a drop, a collection or a campaign, planned with the launch page in mind.",
    ghost: "Lookbook",
    tone: "c" as const,
  },
  {
    key: "behindTheScenes" as const,
    title: "Behind the scenes & events",
    text: "Photos and short clips from a shoot, a set or a night, edited for socials and the recap.",
    ghost: "Behind",
    tone: "a" as const,
  },
];

export default function PhotographySection() {
  return (
    <section
      id="photography"
      className="ember-glow-r relative scroll-mt-20 border-b border-white/10 py-24 md:py-32"
    >
      <div className="container-edge">
        <RevealOnScroll>
          <SectionLabel label="Photography" />
        </RevealOnScroll>
        <RiseHeading
          text="Photography for people who need to be seen properly."
          className="font-display mt-6 max-w-3xl text-4xl font-medium leading-[1.05] text-fg sm:text-5xl lg:text-6xl"
        />
        <RevealOnScroll delay={100}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-70">
            Portraits, press photos and campaign imagery, shot and edited by me, and built to sit
            beside the portfolio, press kit or launch page it is for.
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {lanes.map((lane, position) => (
            <RevealOnScroll key={lane.key} delay={position * 90} className="reveal-wipe">
              <article>
                <PhotoSlot
                  photo={creativePhotos.photography[lane.key]}
                  ghost={lane.ghost}
                  tone={lane.tone}
                  label={`0${position + 1}`}
                  aspect="aspect-[4/5]"
                  sizes="(min-width: 1024px) 22vw, 46vw"
                />
                <h3 className="font-display mt-5 text-xl font-medium leading-snug text-fg sm:text-2xl">
                  {lane.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-70">{lane.text}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-display text-2xl leading-snug text-fg sm:text-3xl">
              For local businesses too: good photos of your work, your team and your premises, for
              the website and the socials.
            </p>
            <p className="mt-5 max-w-lg border-l-2 border-signal/70 pl-4 text-sm leading-relaxed text-fg-70">
              The pictures above are placeholders until finished work is in. Nothing of anyone goes
              up without their written consent, and anyone under 18 needs a parent or guardian to
              agree. Photography prices are being confirmed: ask for a written quote.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/contact?for=photography" variant="signal">
                Ask about photography
              </Button>
              <Button href="/services#photography" variant="ghost" arrow>
                See the options
              </Button>
            </div>
            <p className="mt-5">
              <Link
                href="#first-projects"
                className="font-mono-label underline-hover inline-flex min-h-8 items-center text-[11px] text-fg-70 hover:text-fg"
              >
                Add it to a first project →
              </Link>
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
