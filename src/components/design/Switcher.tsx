"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOOKS } from "./site";

// Preview only: switch the whole site between look A and look C, staying on the same page.
export default function Switcher() {
  const pathname = usePathname();
  const parts = pathname.split("/");
  return (
    <nav
      aria-label="Design options"
      className="lk-switch fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1 rounded-full p-1 text-[12px] shadow-2xl"
    >
      <span className="hidden px-3 opacity-70 sm:inline">Design</span>
      {LOOKS.map((l) => {
        const href = [...parts.slice(0, 2), l.id, ...parts.slice(3)].join("/");
        return (
          <a
            key={l.id}
            href={href}
            aria-current={parts[2] === l.id ? "page" : undefined}
            title={l.note}
            className="whitespace-nowrap rounded-full px-3 py-2 font-semibold transition-opacity hover:opacity-80"
          >
            {l.id.toUpperCase()}
            <span className="hidden sm:inline"> · {l.name}</span>
          </a>
        );
      })}
      <Link href="/" className="whitespace-nowrap rounded-full px-3 py-2 opacity-70 hover:opacity-100">
        Today<span className="hidden sm:inline">&rsquo;s site</span>
      </Link>
    </nav>
  );
}
