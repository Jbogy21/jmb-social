import { faqs } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import RevealOnScroll from "./RevealOnScroll";
import RiseHeading from "./RiseHeading";

export default function FAQ({
  index = "08",
  omit = [],
}: {
  index?: string;
  omit?: string[];
}) {
  const items = faqs.filter((item) => !omit.some((text) => item.question.includes(text)));

  return (
    <section id="faq" className="border-b border-line py-16 sm:py-24 md:py-32">
      <div className="container-edge grid gap-10 md:grid-cols-12 md:gap-8">
        <RevealOnScroll className="md:col-span-4">
          <SectionLabel index={index} label="Questions" />
          <RiseHeading text="Before you get in touch." className="font-display mt-6 text-4xl font-medium leading-[1.05] text-fg sm:text-5xl" />
        </RevealOnScroll>

        <RevealOnScroll className="md:col-span-8">
          <div className="border-t border-line">
            {items.map((item) => (
              <details key={item.question} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-xl font-medium leading-snug text-fg sm:text-2xl">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative h-3 w-3 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-fg after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:bg-fg after:transition-transform after:duration-300 group-open:after:scale-y-0"
                  />
                </summary>
                <p className="max-w-2xl pb-7 text-base leading-relaxed text-fg-70">{item.answer}</p>
              </details>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
