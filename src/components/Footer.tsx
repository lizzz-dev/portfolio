"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FOOTER_LINKS, SITE_META } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="w-full border-t border-paper/15 bg-espresso pb-12 pt-10 text-paper">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-paper/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-light leading-[0.9] tracking-[-0.04em] text-paper">
              {SITE_META.name}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-rule">
              Full-Stack AI Developer · {SITE_META.location}
            </p>
          </div>

          <nav
            aria-label="External profiles and live projects"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[13.5px] font-medium text-linen/90 transition-colors hover:text-paper"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-rule" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-[0.06em] text-rule tabular">
            {SITE_META.copyright}
          </p>

          <button
            type="button"
            onClick={() => scrollTo("#top", 0)}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-linen/80 transition-colors hover:text-paper"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
