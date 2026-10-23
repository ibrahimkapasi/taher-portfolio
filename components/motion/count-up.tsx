"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";

type CountUpProps = Readonly<{
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  separator?: string;
  delay?: number;
  padStart?: number;
  className?: string;
}>;

function format(value: number, { decimals = 0, separator = "", padStart = 0 }: Pick<CountUpProps, "decimals" | "separator" | "padStart">) {
  const [integer, fraction] = value.toFixed(decimals).split(".");
  const padded = integer.padStart(padStart, "0");
  const grouped = separator ? padded.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : padded;
  return fraction === undefined ? grouped : `${grouped}.${fraction}`;
}

/**
 * Renders the final number on the server (good for crawlers and no-JS), resets to zero
 * only while it is still off-screen, then counts up once it scrolls into view.
 */
export function CountUp({ end, suffix = "", prefix = "", decimals = 0, separator = "", delay = 0, padStart = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7, margin: "0px 0px -10% 0px" });
  const reduce = usePrefersReducedMotion();
  const [value, setValue] = useState<number | null>(null);
  const armed = useRef(false);

  // Arm the count only for numbers that start below the fold, so nothing visible jumps.
  useEffect(() => {
    if (reduce) return;
    const frame = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el || armed.current) return;
      if (el.getBoundingClientRect().top > window.innerHeight) {
        armed.current = true;
        setValue(0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  useEffect(() => {
    if (!isInView || !armed.current || reduce) return;
    let frame = 0;
    const duration = 900;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(progress < 1 ? end * eased : null);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [delay, end, isInView, reduce]);

  const shown = reduce || value === null ? end : value;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">
        {prefix}
        {format(end, { decimals, separator, padStart })}
        {suffix}
      </span>
      <span aria-hidden="true">
        {prefix}
        {format(shown, { decimals, separator, padStart })}
        {suffix}
      </span>
    </span>
  );
}
