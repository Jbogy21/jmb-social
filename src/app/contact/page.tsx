import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import RevealOnScroll from "@/components/RevealOnScroll";
import { PageHero } from "@/components/site/blocks";
import { callHref } from "@/components/site/site";
import { isChristmasOfferActive, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with JMB Social: creative direction, photography, PR, websites, content or ads. Tell me what you need and I'll reply within one to two working days. WhatsApp, call, email or use the form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const direct: [string, string, string, boolean][] = [
    ["WhatsApp", siteConfig.phone, siteConfig.whatsappHref, true],
    ["Call", siteConfig.phone, siteConfig.phoneHref, false],
    ["Email", siteConfig.email, `mailto:${siteConfig.email}`, false],
    ["Book a call", siteConfig.bookingUrl ? "Pick a time that suits you" : "Ask for a call back", callHref(), Boolean(siteConfig.bookingUrl)],
    ["Instagram", "@jmb_social", siteConfig.social.instagram, true],
  ];
  return (
    <>
      <PageHero
       
        label="Contact"
        title="Let's make something people notice."
        intro="Tell me who you are, what you're making and where it needs to land. I read every message myself and reply within one to two working days."
      />

      <section className="pb-24 md:pb-32">
        <div className="lk-wrap grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="lk-label">Talk to me directly</p>
            <ul className="mt-4">
              {direct.map(([label, value, href, external]) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="lk-rule group flex items-baseline justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="lk-label block">{label}</span>
                      <span className="lk-h3 mt-1 block break-all text-lg">{value}</span>
                    </span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="lk-body mt-8 text-sm">
              Based in Billingshurst, West Sussex. I travel up to about two hours for shoots and meetings, which covers London
              and most of the South East.
            </p>
          </div>
          <RevealOnScroll className="md:col-span-7 md:col-start-6">
            <div className="lk-form">
              <ContactForm offerActive={isChristmasOfferActive()} />
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
