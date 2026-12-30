"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

export default function MobileNavigation({ sections }: { sections: string[] }) {
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 40rem)");
    const close = () => panel.current?.hidePopover();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <nav
      ref={panel}
      id="mobile-navigation"
      aria-label="Main"
      popover="auto"
      className="fixed inset-x-4 top-[5.5rem] bottom-auto m-0 max-h-[calc(100dvh-6.5rem)] w-auto overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-2 text-zinc-100 shadow-2xl sm:hidden"
    >
      {sections.map((label) => (
        <a
          key={label}
          href={`#${label.toLowerCase()}`}
          onClick={() => panel.current?.hidePopover()}
          className="flex min-h-12 items-center justify-between rounded-xl px-4 font-medium hover:bg-emerald-400/10 focus-visible:outline-emerald-400"
        >
          {label}
          <ArrowUpRight aria-hidden className="size-4 text-emerald-400" />
        </a>
      ))}
    </nav>
  );
}
