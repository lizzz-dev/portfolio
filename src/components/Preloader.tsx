"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderProps {
  progress: number;
  ready: boolean;
  hasFrames: boolean;
  onComplete?: () => void;
}

export function Preloader({
  progress,
  ready,
  hasFrames,
  onComplete,
}: PreloaderProps) {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayProgress(100);
      setVisible(false);
      onComplete?.();
      return;
    }

    // Safety fallback so missing/slow hero assets never trap the user
    const safetyTimer = window.setTimeout(() => {
      setDisplayProgress(100);
      setVisible(false);
      onComplete?.();
    }, hasFrames ? 5500 : 1200);

    return () => window.clearTimeout(safetyTimer);
  }, [hasFrames, onComplete]);

  useEffect(() => {
    if (!visible) return;

    if (!hasFrames) {
      const start = performance.now();
      const duration = 680;
      let rafId = 0;

      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const nextVal = Math.round(eased * 100);
        setDisplayProgress(nextVal);
        if (elapsed < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          window.setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 160);
        }
      };

      rafId = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(rafId);
    }

    setDisplayProgress((prev) => Math.max(prev, Math.round(progress)));

    if (ready) {
      setDisplayProgress(100);
      const timer = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [hasFrames, progress, ready, visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-paper px-6 py-8 md:px-12 md:py-10"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between border-b border-rule-soft pb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-coffee">
              Portfolio
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-coffee tabular">
              2026
            </span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2rem,5vw,3.75rem)] font-normal tracking-[-0.025em] text-espresso"
            >
              LEEZA NAWAZ
            </motion.p>

            <div className="mt-8 w-56 md:w-72">
              <div className="h-[1px] w-full bg-rule-soft">
                <div
                  className="h-full origin-left bg-espresso transition-transform duration-150 ease-out"
                  style={{ transform: `scaleX(${displayProgress / 100})` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-coffee tabular">
                <span>Loading</span>
                <span>{String(displayProgress).padStart(3, "0")}%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-rule-soft pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-coffee">
            <span>Sialkot, Pakistan</span>
            <span>Full-Stack AI Developer</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
