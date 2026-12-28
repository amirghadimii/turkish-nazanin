"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0, y = 28, style }: { children: ReactNode; className?: string; delay?: number; y?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("reveal-init");
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { el.classList.add("is-visible"); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ ...style, "--reveal-y": `${y}px`, "--reveal-delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
