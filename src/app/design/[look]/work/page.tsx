import type { Metadata } from "next";
import { CollabRow, ContactBand, PageHero, ReelsBlock, SectionHead, WorkRows } from "@/components/design/blocks";
import type { Look } from "@/components/design/site";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Work (preview)" };

export default async function WorkPage({ params }: { params: Promise<{ look: string }> }) {
  const look = (await params).look as Look;
  const client = projects.filter((p) => p.status === "client");
  const other = projects.filter((p) => p.status !== "client");
  return (
    <>
      <PageHero
        look={look}
        label="Work"
        title="Real work for real businesses."
        intro="Websites and Reels for local businesses I know, my first creative collaboration in production, and a few concepts, labelled as concepts, for the things I'm building towards."
      />

      <section className="pb-20 md:pb-28">
        <div className="lk-wrap">
          <SectionHead label="Client work" title="Local business" side="Websites and content for local businesses. Open one to see the brief, the approach and what was made." />
          <div className="mt-10 md:mt-14">
            <WorkRows look={look} list={client} />
          </div>
        </div>
      </section>

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead label="Creative" title="Fashion, music & modelling" side="The creative side is new. The first collaboration is being made now." />
          <div className="mt-10 md:mt-14">
            <CollabRow />
          </div>
        </div>
      </section>

      <ReelsBlock />

      <section className="lk-rule py-20 md:py-28">
        <div className="lk-wrap">
          <SectionHead
            label="Studio & concepts"
            title="Built to show how I work"
            side="This site, plus concepts for apps and AI. They're not client work, and they say so."
          />
          <div className="mt-10 md:mt-14">
            <WorkRows look={look} list={other} drift={false} />
          </div>
        </div>
      </section>

      <ContactBand look={look} title="Could yours be next?" />
    </>
  );
}
