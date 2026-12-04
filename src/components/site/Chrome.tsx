import Link from "next/link";
import { christmasOffer, isChristmasOfferActive, siteConfig } from "@/lib/data";
import Menu from "./Menu";
import { SERVICES } from "./site";

// A slim line above the header while the Christmas offer runs. It switches itself off after
// the closing date (the layout re-renders hourly).
export function OfferBar() {
  if (!isChristmasOfferActive()) return null;
  return (
    <Link href="/contact" className="group block border-b border-[var(--lk-line)] bg-[var(--lk-surface)]">
      <span className="lk-wrap flex items-center justify-center gap-2.5 py-2.5 text-center text-[13px] text-[var(--lk-fg)]">
        <span className="lk-dot shrink-0" aria-hidden="true" />
        <span className="sm:hidden">{christmasOffer.short}</span>
        <span className="hidden sm:inline">
          {christmasOffer.short} · book by {christmasOffer.endsLabel}
        </span>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

// The header stays plain (no blur or transform), so the full-screen menu inside it can cover
// the whole window.
export function Header() {
  return (
    <header className="sticky top-0 z-[85] border-b border-[var(--lk-line)] bg-[var(--lk-bg)]">
      <div className="lk-wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="lk-h3 relative z-[85] text-lg">
          JMB Social
        </Link>
        <div className="flex items-center gap-2">
          <Menu />
          <Link href="/contact" className="lk-btn relative z-[85] hidden !px-4 !py-2.5 !text-[13px] sm:inline-flex">
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const pages: [string, string][] = [
    ["Work", "/work"],
    ["What I do", "/services"],
    ["Creative", "/creative"],
    ["Local business", "/local-business"],
    ["About", "/about"],
    ["FAQ", "/faq"],
    ["Contact", "/contact"],
  ];
  return (
    <footer className="lk-rule pb-28 pt-16">
      <div className="lk-wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="lk-h2 text-4xl">JMB Social</p>
          <p className="lk-label mt-3">{siteConfig.descriptor}</p>
          <p className="lk-body mt-6 max-w-sm text-sm">
            Creative direction, PR and photography for people building a name, and websites and content for local
            businesses. Based in Billingshurst, West Sussex.
          </p>
        </div>
        <nav aria-label="Pages" className="md:col-span-2">
          <p className="lk-label">Pages</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {pages.map(([label, path]) => (
              <li key={path}>
                <Link href={path} className="lk-link no-underline hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="What I do" className="md:col-span-3">
          <p className="lk-label">What I do</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="lk-link no-underline hover:underline">{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="lk-label">Contact</p>
          <ul className="lk-body mt-4 flex flex-col gap-2 text-sm">
            <li><a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="lk-link">WhatsApp</a></li>
            <li><a href={siteConfig.phoneHref} className="lk-link">{siteConfig.phone}</a></li>
            <li><a href={`mailto:${siteConfig.email}`} className="lk-link break-all">{siteConfig.email}</a></li>
            <li><a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="lk-link">Instagram</a></li>
            {siteConfig.social.linkedin && (
              <li><a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="lk-link">LinkedIn</a></li>
            )}
          </ul>
        </div>
      </div>
      <div className="lk-wrap mt-14 flex flex-wrap justify-between gap-3">
        <p className="lk-label">© 2026 JMB Social · Billingshurst, West Sussex</p>
        <Link href="/privacy" className="lk-label hover:underline">Privacy</Link>
      </div>
    </footer>
  );
}
