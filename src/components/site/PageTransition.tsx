"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

// The loading screen between pages. Clicking a link to another page of the site slides a panel
// up over the screen with the name of the page you're going to, then the new page arrives and
// the panel slides away upwards. Back and forward, new tabs and people who ask for less motion
// get a normal page change.
const COVER_MS = 520;

export default function PageTransition({ names }: { names: Record<string, string> }) {
  const router = useRouter();
  const pathname = usePathname();
  const [target, setTarget] = useState<string | null>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (event: MouseEvent) => {
      if (reduced || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.startsWith("/api/")) return; // files, not pages
      if (url.pathname === window.location.pathname) return; // same page: let the anchor scroll
      event.preventDefault();
      event.stopPropagation();
      const key = url.pathname.replace(/^\/|\/$/g, "");
      setLabel(names[key] ?? names[key.split("/")[0]] ?? "");
      setTarget(url.pathname);
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), COVER_MS);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router, names]);

  // covering: on the way to a new page. leaving: the new page is here, slide the panel away.
  const state = target === null ? "rest" : pathname === target ? "leaving" : "covering";

  return (
    <div
      aria-hidden="true"
      data-state={state}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && state === "leaving") setTarget(null);
      }}
      className="lk-curtain pointer-events-none fixed inset-0 z-[95] flex flex-col items-center justify-center"
    >
      <p className="lk-label flex items-center gap-2.5 !text-[var(--lk-bg)] opacity-70">
        <span className="lk-dot" />
        JMB Social
      </p>
      <p className="lk-h2 mt-4 text-[13vw] !text-[var(--lk-bg)] md:text-[7vw]">{label}</p>
      <span className="lk-curtain-bar mt-8 block h-[2px] w-40 overflow-hidden bg-[var(--lk-bg)]/20">
        <span className="block h-full w-full bg-[var(--lk-accent)]" />
      </span>
    </div>
  );
}
