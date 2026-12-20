"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(value: string) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const number = match[2];
  return {
    prefix: match[1],
    target: Number(number),
    suffix: match[3],
    decimals: number.includes(".") ? number.split(".")[1].length : 0,
  };
}

/**
 * Counts a proof-point value up once on first view, adapted from React Bits'
 * CountUp. The server-rendered text is the final value, so no-JS readers and
 * reduced-motion readers never see a number in flight.
 */
export function CountUp({ value, duration = 1100 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const parsed = parseValue(value);

  const prefix = parsed?.prefix ?? "";
  const target = parsed?.target ?? NaN;
  const suffix = parsed?.suffix ?? "";
  const decimals = parsed?.decimals ?? 0;

  useEffect(() => {
    const node = ref.current;
    if (!node || !Number.isFinite(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;
    let cancelled = false;

    const run = () => {
      if (started) return;
      started = true;

      const start = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(
          `${prefix}${(target * eased).toFixed(decimals)}${suffix}`,
        );
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };
      frame = requestAnimationFrame(tick);
    };

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            run();
          }
        },
        { threshold: 0.5 },
      );
      observer.observe(node);
    } else {
      run();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, prefix, suffix, decimals, duration, value]);

  return (
    <span ref={ref} aria-label={value}>
      {display}
    </span>
  );
}
