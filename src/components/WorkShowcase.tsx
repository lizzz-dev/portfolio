"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { CaseStudySheet } from "./CaseStudySheet";

gsap.registerPlugin(ScrollTrigger);

type ViewMode = "gallery" | "index";

export function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(
    null
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  // Smooth spring-driven floating image preview for Index Mode
  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const smoothX = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.5 });

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  useEffect(() => {
    if (viewMode !== "gallery") return;
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const photos = section.querySelectorAll<HTMLElement>("[data-photo-parallax]");
      photos.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.08, yPercent: -3.5 },
          {
            scale: 1.0,
            yPercent: 3.5,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [filteredProjects, viewMode]);

  const handleIndexPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerX.set(e.clientX + 28);
    pointerY.set(e.clientY - 120);
  };

  const renderGalleryCard = (
    project: ProjectItem,
    aspectClass: string,
    featured = false
  ) => (
    <motion.article
      key={project.slug}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => setSelectedProject(project)}
        data-cursor="explore"
        aria-label={`Open case study for ${project.title}`}
        className="relative block w-full overflow-hidden bg-linen text-left"
      >
        <div className={`relative w-full overflow-hidden ${aspectClass}`}>
          <div
            data-photo-parallax
            className="relative h-full w-full"
            style={{ willChange: "transform" }}
          >
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              sizes={
                featured
                  ? "100vw"
                  : "(max-width: 1024px) 100vw, 55vw"
              }
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          </div>
          {/* Subtle quiet scrim only on hover so imagery stays museum-pure */}
          <div className="pointer-events-none absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/12" />
        </div>
      </button>

      <div
        className={`mt-5 grid grid-cols-1 gap-3 border-t border-rule pt-4 ${
          featured ? "lg:grid-cols-12 lg:items-baseline lg:gap-8" : ""
        }`}
      >
        <div className={featured ? "lg:col-span-5" : ""}>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-coffee tabular">
            <span className="text-espresso">{project.index}</span>
            <span className="text-rule">/</span>
            <span>{project.context}</span>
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
            type="button"
            onClick={() => setSelectedProject(project)}
            data-cursor="view"
            className="mt-2.5 block text-left"
          >
            <h3
              className={`font-display font-light leading-[1.05] tracking-[-0.025em] text-espresso transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:text-accent ${
                featured
                  ? "text-[clamp(2.2rem,4vw,3.4rem)]"
                  : "text-[clamp(1.8rem,2.8vw,2.45rem)]"
              }`}
            >
              {project.title}
            </h3>
          </button>
        </div>

        <div
          className={`flex flex-col justify-between gap-4 ${
            featured ? "lg:col-span-7" : ""
          }`}
        >
          <p className="max-w-[58ch] text-[14.5px] leading-[1.68] text-coffee sm:text-[15px]">
            {featured ? project.summary : project.shortNote}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.03em] text-espresso/85">
              {project.stackLabel}
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                data-cursor="view"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-espresso transition-colors hover:text-accent"
              >
                <span>Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[12.5px] font-medium text-coffee transition-colors hover:text-espresso"
                >
                  <span>Live</span>
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[12.5px] font-medium text-coffee transition-colors hover:text-espresso"
              >
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );

  const showMagazineSpread =
    viewMode === "gallery" &&
    activeFilter === "All" &&
    filteredProjects.length === 5;

  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="w-full border-t border-espresso/15 bg-paper py-24 sm:py-32 lg:py-40"
        aria-labelledby="work-heading"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Header + Underline Filters + Gallery/Index Switcher */}
          <div className="flex flex-col justify-between gap-8 border-b border-espresso/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-coffee">
                Selected Work
              </p>
              <h2
                id="work-heading"
                className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.03em] text-espresso"
              >
                Five Shipped Systems
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 lg:justify-end">
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter)}
                      className={`relative pb-2 text-[13px] font-medium tracking-[0.01em] transition-colors ${
                        isActive
                          ? "text-espresso"
                          : "text-coffee hover:text-espresso"
                      }`}
                    >
                      <span>{filter}</span>
                      {isActive && (
                        <motion.span
                          layoutId="work-filter-underline"
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-accent"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* View Mode Switcher */}
              <div
                className="inline-flex border border-rule"
                role="group"
                aria-label="Display layout"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("gallery")}
                  aria-pressed={viewMode === "gallery"}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                    viewMode === "gallery"
                      ? "bg-espresso text-paper"
                      : "bg-transparent text-coffee hover:text-espresso"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Gallery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("index")}
                  aria-pressed={viewMode === "index"}
                  className={`inline-flex items-center gap-1.5 border-l border-rule px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                    viewMode === "index"
                      ? "bg-espresso text-paper"
                      : "bg-transparent text-coffee hover:text-espresso"
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Content Modes */}
          <AnimatePresence mode="wait">
            {viewMode === "gallery" ? (
              <motion.div
                key={`gallery-${activeFilter}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-14 sm:mt-16"
              >
                {showMagazineSpread ? (
                  <div className="space-y-24 sm:space-y-32 lg:space-y-36">
                    {/* Opening Full-Width Feature Spread: Export Ready */}
                    {renderGalleryCard(
                      filteredProjects[0],
                      "aspect-[16/9] lg:aspect-[16/7.6]",
                      true
                    )}

                    {/* Staggered Asymmetric Pair: TaqwaLens + RescueAI */}
                    <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
                      <div className="lg:col-span-5">
                        {renderGalleryCard(
                          filteredProjects[1],
                          "aspect-[3/4]"
                        )}
                      </div>
                      <div className="lg:col-span-7 lg:mt-20">
                        {renderGalleryCard(
                          filteredProjects[2],
                          "aspect-[3/2]"
                        )}
                      </div>
                    </div>

                    {/* Reversed Asymmetric Pair: MindBridge-RAG + Kroma Roasters */}
                    <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
                      <div className="lg:col-span-7 lg:mt-16">
                        {renderGalleryCard(
                          filteredProjects[3],
                          "aspect-[4/3]"
                        )}
                      </div>
                      <div className="lg:col-span-5">
                        {renderGalleryCard(
                          filteredProjects[4],
                          "aspect-[3/4]"
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
                    {filteredProjects.map((project) =>
                      renderGalleryCard(project, "aspect-[4/3]")
                    )}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={`index-${activeFilter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onPointerMove={handleIndexPointerMove}
                onPointerLeave={() => setHoveredProject(null)}
                className="relative mt-4 divide-y divide-espresso/20 border-b border-espresso/20"
              >
                {filteredProjects.map((project) => (
                  <div
                    key={project.slug}
                    onMouseEnter={() => setHoveredProject(project)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className="group py-8 sm:py-10"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      data-cursor="view"
                      className="grid w-full grid-cols-1 items-baseline gap-3 text-left lg:grid-cols-12 lg:gap-8"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-coffee tabular lg:col-span-1">
                        {project.index}
                      </span>
                      <span className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-none tracking-[-0.03em] text-espresso transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent lg:col-span-5">
                        {project.title}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-coffee lg:col-span-3">
                        {project.context}
                        {project.isLive && (
                          <span className="ml-2 text-accent">· Live</span>
                        )}
                      </span>
                      <span className="flex items-center justify-between font-mono text-[11px] text-coffee tabular lg:col-span-3">
                        <span>{project.year}</span>
                        <ArrowUpRight
                          className="h-5 w-5 text-espresso transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Floating Desktop Photographic Preview — outside transformed ancestors for exact viewport coords */}
      <AnimatePresence>
        {viewMode === "index" && hoveredProject && (
          <motion.div
            key={hoveredProject.slug}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: smoothX,
              y: smoothY,
            }}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[260px] w-[360px] overflow-hidden border border-espresso/20 bg-linen shadow-xl shadow-espresso/15 lg:block"
          >
            <Image
              src={hoveredProject.imageSrc}
              alt=""
              fill
              sizes="360px"
              className="object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <CaseStudySheet
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        allProjects={PROJECTS}
      />
    </>
  );
}
