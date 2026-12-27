"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface CaseStudySheetProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  allProjects: ProjectItem[];
}

export function CaseStudySheet({
  project,
  onClose,
  onSelectProject,
  allProjects,
}: CaseStudySheetProps) {
  const { lock, unlock } = useSmoothScroll();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    lock();
    const prevFocus = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      unlock();
      prevFocus?.focus();
    };
  }, [project, onClose, lock, unlock]);

  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project]);

  const currentIndex = project
    ? allProjects.findIndex((p) => p.slug === project.slug)
    : -1;
  const nextProject =
    currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            aria-label="Close case study"
            className="absolute inset-0 bg-espresso/60 backdrop-blur-[2px]"
          />

          {/* Slide-over Luxury Monograph Drawer */}
          <motion.aside
            ref={scrollContainerRef}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[840px] flex-col overflow-y-auto border-l border-espresso/20 bg-paper"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-rule bg-paper/95 px-6 py-4 backdrop-blur-md sm:px-10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-coffee tabular">
                <span className="text-espresso">Plate {project.index}</span>
                <span className="text-rule">/</span>
                <span>{project.year}</span>
                {project.isLive && (
                  <>
                    <span className="text-rule">/</span>
                    <span className="text-accent">Live</span>
                  </>
                )}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center gap-2 border border-espresso/30 px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-paper"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Full-bleed Hero Photography */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-espresso/10">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 840px) 100vw, 840px"
                className="object-cover"
                priority
              />
            </div>

            <div className="px-6 py-9 sm:px-10 sm:py-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                {project.context}
              </p>
              <h2
                id="case-study-title"
                className="mt-3 font-display text-[clamp(2.5rem,5.2vw,4rem)] font-light leading-[1.02] tracking-[-0.03em] text-espresso"
              >
                {project.title}
              </h2>
              <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.72] text-coffee sm:text-[16.5px]">
                {project.summary}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-espresso bg-espresso px-6 py-3.5 text-[12.5px] font-medium tracking-[0.02em] text-paper transition-colors hover:border-accent hover:bg-accent"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-espresso/40 bg-transparent px-6 py-3.5 text-[12.5px] font-medium tracking-[0.02em] text-espresso transition-colors hover:border-espresso hover:bg-linen"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              </div>

              {/* Verified Figures Callout Strip */}
              <div
                className={`mt-10 grid border-y border-espresso/20 bg-linen/50 ${
                  project.verifiedMetrics.length === 4
                    ? "grid-cols-2 sm:grid-cols-4"
                    : project.verifiedMetrics.length === 2
                      ? "grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-3"
                }`}
              >
                {project.verifiedMetrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`px-5 py-6 ${
                      idx > 0
                        ? "border-t border-rule sm:border-l sm:border-t-0"
                        : ""
                    } ${
                      project.verifiedMetrics.length === 4 && idx === 1
                        ? "border-l border-t-0"
                        : ""
                    } ${
                      project.verifiedMetrics.length === 4 && idx === 3
                        ? "border-l"
                        : ""
                    }`}
                  >
                    <p className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-light leading-none tracking-[-0.025em] text-espresso tabular">
                      {metric.value}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-coffee">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Role & Stack */}
              <div className="mt-10 grid grid-cols-1 gap-6 border-b border-rule pb-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-coffee">
                    Role
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-espresso">
                    {project.role}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-coffee">
                    Stack
                  </h3>
                  <p className="mt-2 font-mono text-[12px] leading-[1.7] text-espresso">
                    {project.stackLabel}
                  </p>
                </div>
              </div>

              {/* Problem */}
              <section className="mt-10">
                <h3 className="font-display text-[1.7rem] font-light tracking-[-0.02em] text-espresso">
                  Problem
                </h3>
                <p className="mt-3 max-w-[64ch] text-[15.5px] leading-[1.75] text-coffee">
                  {project.problem}
                </p>
              </section>

              {/* System Flow */}
              <section className="mt-11 border-t border-rule-soft pt-9">
                <h3 className="font-display text-[1.7rem] font-light tracking-[-0.02em] text-espresso">
                  System Flow
                </h3>
                <ol className="mt-6 space-y-0 divide-y divide-rule-soft border-y border-rule">
                  {project.systemFlow.map((step, idx) => (
                    <li
                      key={step.label}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-5"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent tabular sm:col-span-1">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14.5px] font-semibold text-espresso sm:col-span-4">
                        {step.label}
                      </span>
                      <span className="text-[14.5px] leading-[1.6] text-coffee sm:col-span-7">
                        {step.detail}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* What I Built */}
              <section className="mt-11 border-t border-rule-soft pt-9">
                <h3 className="font-display text-[1.7rem] font-light tracking-[-0.02em] text-espresso">
                  What I Built
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {project.whatIBuilt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 text-[15.5px] leading-[1.7] text-coffee"
                    >
                      <span
                        className="mt-3 h-[1px] w-4 shrink-0 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Next Case Study Traversal with Thumbnail */}
              {nextProject && (
                <div className="mt-14 border-t border-espresso pt-9">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coffee">
                    Next Case Study
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    data-cursor="view"
                    className="group mt-4 flex w-full items-center justify-between gap-6 text-left"
                  >
                    <div className="flex items-center gap-5">
                      <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden bg-linen sm:block">
                        <Image
                          src={nextProject.imageSrc}
                          alt={nextProject.imageAlt}
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <p className="font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-light leading-none tracking-[-0.025em] text-espresso transition-colors group-hover:text-accent">
                          {nextProject.title}
                        </p>
                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-coffee">
                          {nextProject.context}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-7 w-7 shrink-0 text-espresso transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
