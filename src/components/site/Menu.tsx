"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/data";
import { SERVICES } from "./site";

// The full-screen menu behind the three-line button, Lama Lama style: the main pages large on
// the left, every service listed under "What I do", and the ways to get in touch.
export default function Menu() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so changing page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  // Where the header ends when the menu opens (lower while the offer bar above it is in view).
  const [top, setTop] = useState(72);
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
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "What I do", href: "/services" },
    { label: "Creative", href: "/creative" },
    { label: "Local business", href: "/local-business" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          const header = event.currentTarget.closest("header");
          if (header) setTop(Math.max(0, Math.round(header.getBoundingClientRect().bottom)));
          setOpenOn(open ? null : pathname);
        }}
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
        className="lk-menu fixed inset-x-0 bottom-0 z-[80] overflow-y-auto overscroll-contain"
        style={{ top }}
        inert={!open}
      >
        <div className="lk-wrap grid min-h-full gap-12 pb-12 pt-10 md:grid-cols-12 md:pt-14">
          <nav aria-label="Pages" className="md:col-span-7">
            <ul>
              {main.map((item, i) => {
                const current = pathname === item.href;
                return (
                  <li key={item.label} className="lk-menu-item" style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className={`lk-h2 group flex items-baseline gap-4 py-1.5 text-[11vw] md:text-[4.6vw] xl:text-[4.2rem] ${current ? "" : "opacity-80 hover:opacity-100"}`}
                    >
                      {current && <span className="lk-dot -translate-y-[0.4em]" aria-hidden="true" />}
                      {item.label}
                    </Link>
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
                    <Link href={`/services/${s.slug}`} className="lk-rule flex items-center justify-between gap-4 py-3 text-[15px] hover:opacity-80">
                      {s.name}
                      <span aria-hidden="true">→</span>
                    </Link>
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
