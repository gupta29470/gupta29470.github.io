"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  /** Hold the start, in milliseconds. */
  delay?: number;
  /** Vertical travel, in pixels. */
  distance?: number;
};

/**
 * A one-time, in-view reveal, adapted from React Bits' AnimatedContent.
 *
 * The site already has its own print-derived motion language, so this is a
 * dependency-free version: IntersectionObserver decides when, the Web
 * Animations API does the fade and lift. No GSAP, no scroll-jacking.
 */
export function Reveal({ delay = 0, distance = 12, children, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.dataset.revealed === "true") return;

    let observer: IntersectionObserver | undefined;
    let animation: Animation | undefined;

    const play = () => {
      if (node.dataset.revealed === "true") return;
      node.dataset.revealed = "true";
      animation = node.animate(
        [
          { opacity: 0, transform: `translateY(${distance}px)` },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 480,
          delay,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          fill: "backwards",
        },
      );
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            play();
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
      );
      observer.observe(node);
    } else {
      play();
    }

    return () => {
      observer?.disconnect();
      animation?.cancel();
    };
  }, [delay, distance]);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
