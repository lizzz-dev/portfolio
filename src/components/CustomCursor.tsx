"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "view" | "explore";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || reduced) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const animate = () => {
      const ease = 0.2;
      currentRef.current.x +=
        (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y +=
        (targetRef.current.y - currentRef.current.y) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafRef.current = window.requestAnimationFrame(animate);
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      const custom = target.closest("[data-cursor]");
      if (custom) {
        const value = custom.getAttribute("data-cursor");
        if (value === "explore") return "explore";
        if (value === "view") return "view";
        if (value === "interactive") return "interactive";
      }
      if (
        target.closest(
          "a, button, input, textarea, select, [role='button'], [role='tab'], label"
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      setVisible(true);
      setMode(resolveMode(e.target));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  if (!enabled) return null;

  const isLabeled = mode === "view" || mode === "explore";
  const labelText = mode === "explore" ? "EXPLORE" : mode === "view" ? "VIEW" : "";

  const sizeClass = isLabeled
    ? "h-16 w-16 bg-espresso text-paper"
    : mode === "interactive"
      ? "h-8 w-8 border border-espresso bg-espresso/10"
      : "h-2.5 w-2.5 bg-espresso";

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[120] hidden items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out md:flex ${sizeClass} ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    >
      <span
        ref={labelRef}
        className={`font-mono text-[9px] font-medium uppercase tracking-[0.18em] transition-opacity duration-150 ${
          isLabeled ? "opacity-100" : "opacity-0"
        }`}
      >
        {labelText}
      </span>
    </div>
  );
}
