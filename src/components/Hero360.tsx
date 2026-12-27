"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export interface Hero360Props {
  /**
   * Naturally sorted public image URLs discovered from `public/hero-frames/`.
   * When non-empty, activates the linear 0° → 360° scroll-scrubbed canvas sequence.
   * When empty, renders the full-bleed editorial masthead cover + sculptural still life.
   */
  framePaths: string[];
  /**
   * Optional drop-in slot for a Three.js / React Three Fiber (.glb) or Spline viewer.
   */
  customSlot?: React.ReactNode;
  onPreloadProgress?: (pct: number) => void;
  onReady?: () => void;
}

export function Hero360({
  framePaths,
  customSlot,
  onPreloadProgress,
  onReady,
}: Hero360Props) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mastheadRef = useRef<HTMLDivElement | null>(null);
  const photoParallaxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const angleReadoutRef = useRef<HTMLSpanElement | null>(null);
  const copyGroupRef = useRef<HTMLDivElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const readyFramesRef = useRef(false);
  const { scrollTo } = useSmoothScroll();

  const hasFrames = framePaths.length > 0;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isCancelled = false;
    let activeFrameIndex = -1;

    const drawCanvasFrame = (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas || !hasFrames || !readyFramesRef.current) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const clamped = Math.max(0, Math.min(1, progress));
      const idx = Math.round(clamped * (framePaths.length - 1));
      const img = framesRef.current[idx] ?? framesRef.current.find(Boolean);
      if (!img || (idx === activeFrameIndex && activeFrameIndex !== -1)) return;

      activeFrameIndex = idx;
      ctx.fillStyle = "#EBE3D6";
      ctx.fillRect(0, 0, rect.width, rect.height);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = rect.width / rect.height;
      let drawW = rect.width;
      let drawH = rect.height;
      let drawX = 0;
      let drawY = 0;

      if (imgRatio > canvasRatio) {
        drawH = rect.width / imgRatio;
        drawY = (rect.height - drawH) * 0.5;
      } else {
        drawW = rect.height * imgRatio;
        drawX = (rect.width - drawW) * 0.5;
      }
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    };

    if (hasFrames && !customSlot) {
      framesRef.current = new Array(framePaths.length).fill(null);
      let loadedCount = 0;
      framePaths.forEach((src, i) => {
        const img = new window.Image();
        img.decoding = "async";
        img.onload = () => {
          if (isCancelled) return;
          framesRef.current[i] = img;
          loadedCount += 1;
          onPreloadProgress?.((loadedCount / framePaths.length) * 100);
          if (i === 0 && !readyFramesRef.current) {
            readyFramesRef.current = true;
            activeFrameIndex = -1;
            drawCanvasFrame(0);
          }
          if (loadedCount === framePaths.length) {
            readyFramesRef.current = true;
            onReady?.();
            drawCanvasFrame(0);
          }
        };
        img.onerror = () => {
          if (isCancelled) return;
          loadedCount += 1;
          onPreloadProgress?.((loadedCount / framePaths.length) * 100);
          if (loadedCount === framePaths.length) {
            readyFramesRef.current = framesRef.current.some(Boolean);
            onReady?.();
          }
        };
        img.src = src;
      });
    } else {
      onPreloadProgress?.(100);
      onReady?.();
    }

    if (reducedMotion) {
      return () => {
        isCancelled = true;
      };
    }

    const ctxGsap = gsap.context(() => {
      // Crisp masked entrance for the monumental masthead & copy
      if (mastheadRef.current) {
        gsap.fromTo(
          mastheadRef.current.querySelectorAll("[data-masthead-line]"),
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 1.05,
            delay: hasFrames ? 0.1 : 0.35,
            stagger: 0.08,
            ease: "power4.out",
          }
        );
      }

      if (copyGroupRef.current) {
        gsap.fromTo(
          copyGroupRef.current.querySelectorAll("[data-hero-reveal]"),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            delay: hasFrames ? 0.25 : 0.52,
            ease: "power3.out",
          }
        );
      }

      // If real 360° frames exist, pin strictly for linear 0° → 360° scrubbing
      if (hasFrames && !customSlot) {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => (window.innerWidth < 768 ? "+=110%" : "+=165%"),
          pin: true,
          pinSpacing: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            drawCanvasFrame(self.progress);
            const deg = Math.round(self.progress * 360) % 361;
            if (angleReadoutRef.current) {
              angleReadoutRef.current.textContent = `${String(deg).padStart(3, "0")}° / 360°`;
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (scrollHintRef.current) {
              scrollHintRef.current.style.opacity = String(
                Math.max(0, 1 - self.progress / 0.14)
              );
            }
          },
        });
      } else {
        // Effortless, fluid editorial parallax (zero clunky forced pin pause!)
        if (photoParallaxRef.current) {
          gsap.fromTo(
            photoParallaxRef.current,
            { scale: 1.07, yPercent: -3 },
            {
              scale: 1,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
              },
            }
          );
        }

        if (mastheadRef.current) {
          gsap.to(mastheadRef.current, {
            yPercent: -14,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          });
        }

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (scrollHintRef.current) {
              scrollHintRef.current.style.opacity = String(
                Math.max(0, 1 - self.progress / 0.25)
              );
            }
          },
        });
      }
    }, section);

    return () => {
      isCancelled = true;
      ctxGsap.revert();
    };
  }, [framePaths, hasFrames, customSlot, onPreloadProgress, onReady]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between bg-paper pt-16"
      aria-label="Introduction"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-6 pt-5 sm:px-8 sm:pt-7 lg:px-12 lg:pb-8 lg:pt-8">
        {/* Monumental Editorial Masthead Cover */}
        <div ref={mastheadRef} className="w-full border-b border-espresso pb-4 sm:pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-coffee sm:text-[11px]">
            <span>{SITE_META.roleLine}</span>
            <span className="hidden tabular sm:inline">
              UMT Sialkot · Portfolio 2026
            </span>
          </div>

          <h1 className="overflow-hidden font-display text-[clamp(2.85rem,11.6vw,10.7rem)] font-light uppercase leading-[0.86] tracking-[-0.045em] text-espresso">
            <span data-masthead-line className="block">
              Leeza Nawaz
            </span>
          </h1>
        </div>

        {/* Asymmetric Magazine Spread — Copy vs Full Sculptural Photography */}
        <div className="mt-7 grid flex-1 grid-cols-1 items-end gap-8 sm:mt-9 lg:grid-cols-12 lg:gap-12">
          <div
            ref={copyGroupRef}
            className="order-2 flex flex-col items-start justify-end lg:order-1 lg:col-span-6 lg:pb-2"
          >
            <p
              data-hero-reveal
              className="max-w-[26ch] font-display text-[clamp(1.55rem,2.6vw,2.35rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso"
            >
              {SITE_META.headline}
            </p>

            <p
              data-hero-reveal
              className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-coffee sm:text-[16px]"
            >
              {SITE_META.supportingLine}
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work", -64);
                }}
                className="inline-flex items-center gap-2 border border-espresso bg-espresso px-6 py-3.5 text-[13px] font-medium tracking-[0.02em] text-paper transition-colors hover:border-accent hover:bg-accent"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact", -64);
                }}
                className="editorial-link py-2 text-[13.5px] font-medium text-espresso transition-colors hover:text-accent"
              >
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* Right Full Photographic / 360° Frame Aperture */}
          <div className="order-1 w-full lg:order-2 lg:col-span-6">
            <div className="relative overflow-hidden bg-linen">
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
                {customSlot ? (
                  customSlot
                ) : hasFrames ? (
                  <canvas
                    ref={canvasRef}
                    className="block h-full w-full"
                    aria-label="Interactive 360-degree portrait sequence controlled by scroll"
                    role="img"
                  />
                ) : (
                  <div
                    ref={photoParallaxRef}
                    className="relative h-full w-full"
                    style={{ willChange: "transform" }}
                  >
                    <Image
                      src={SITE_META.heroImageSrc}
                      alt={SITE_META.heroImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                )}
              </div>

              {hasFrames && (
                <div className="absolute bottom-3 right-3 border border-espresso/20 bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-espresso tabular backdrop-blur-sm">
                  <span ref={angleReadoutRef}>000° / 360°</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator + Hairline Progress */}
        <div className="mt-8 flex items-center justify-between gap-6 border-t border-rule-soft pt-4">
          <div
            ref={scrollHintRef}
            className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-coffee transition-opacity duration-200 sm:text-[11px]"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </div>

          <div
            className="hidden h-[1px] max-w-sm flex-1 bg-rule-soft sm:block"
            aria-hidden="true"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-espresso"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-coffee tabular sm:text-[11px]">
            Sialkot, PK
          </span>
        </div>
      </div>
    </section>
  );
}
