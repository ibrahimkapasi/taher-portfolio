"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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

export function CountUp({ end, suffix = "", prefix = "", decimals = 0, separator = "", delay = 0, padStart = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) return;

    let frame = 0;
    let timer = 0;
    const duration = 800;
    timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(end * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(frame); };
  }, [delay, end, isInView, reduceMotion]);

  const displayedValue = reduceMotion ? end : value;
  const fixed = displayedValue.toFixed(decimals);
  const [integer, fraction] = fixed.split(".");
  const padded = integer.padStart(padStart, "0");
  const formatted = separator ? padded.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : padded;

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${end}${suffix}`}>
      {prefix}{formatted}{fraction === undefined ? "" : `.${fraction}`}{suffix}
    </span>
  );
}
