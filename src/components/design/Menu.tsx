"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/data";
import { SERVICES, lp, type Look } from "./site";

// The full-screen menu behind the three-line button, Lama Lama style: the main pages large on
// the left, every service listed under "What I do", and the ways to get in touch.
export default function Menu({ look }: { look: Look }) {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so changing page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOn(null);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const main = [
    { label: "Home", href: lp(look) },
    { label: "Work", href: lp(look, "/work") },
    { label: "What I do", href: lp(look, "/services") },
    { label: "Creative", href: lp(look, "/creative") },
    { label: "Local business", href: lp(look, "/local-business") },
    { label: "About", href: lp(look, "/about") },
    { label: "FAQ", href: lp(look, "/faq") },
    { label: "Contact", href: lp(look, "/contact") },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="site-menu"
        className="lk-menu-btn relative z-[85] flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold"
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
          <span className={`h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? "translate-y-[3.25px] rotate-45" : ""}`} />
          <span className={`h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
        </span>
      </button>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open}
        className="lk-menu fixed inset-x-0 bottom-0 top-[72px] z-[80] overflow-y-auto overscroll-contain"
        inert={!open}
      >
        <div className="lk-wrap grid min-h-full gap-12 pb-12 pt-10 md:grid-cols-12 md:pt-14">
          <nav aria-label="Pages" className="md:col-span-7">
            <ul>
              {main.map((item, i) => {
                const current = pathname === item.href;
                return (
                  <li key={item.label} className="lk-menu-item" style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}>
                    <a
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className={`lk-h2 group flex items-baseline gap-4 py-1.5 text-[11vw] md:text-[4.6vw] xl:text-[4.2rem] ${current ? "" : "opacity-80 hover:opacity-100"}`}
                    >
                      {current && <span className="lk-dot -translate-y-[0.4em]" aria-hidden="true" />}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex flex-col gap-10 md:col-span-4 md:col-start-9 md:pt-4">
            <div>
              <p className="lk-label">What I do</p>
              <ul className="mt-4">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <a href={lp(look, `/services/${s.slug}`)} className="lk-rule flex items-center justify-between gap-4 py-3 text-[15px] hover:opacity-80">
                      {s.name}
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lk-body text-sm">
              <p className="lk-label mb-3">Get in touch</p>
              <p>
                <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="lk-link">WhatsApp {siteConfig.phone}</a>
              </p>
              <p className="mt-1">
                <a href={`mailto:${siteConfig.email}`} className="lk-link">{siteConfig.email}</a>
              </p>
              <p className="mt-4">Billingshurst, West Sussex</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
