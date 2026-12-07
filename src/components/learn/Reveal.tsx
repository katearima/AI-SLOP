"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/components/layout/prefs";
import { cx } from "@/components/ui";

/**
 * Uncovers its content with a scan line when it scrolls into view.
 * Server HTML is fully visible; only blocks that start below the fold are hidden, and only once JS runs.
 */
export function Reveal({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "ul" | "ol" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.reveal = "pending";
    const show = () => {
      el.dataset.reveal = "shown";
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    // Backup for the observer: a cheap position check on scroll, so content can never stay hidden.
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.88) show();
    };
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && show(), { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} data-reveal="" className={cx(className)}>
      {children}
    </Tag>
  );
}
