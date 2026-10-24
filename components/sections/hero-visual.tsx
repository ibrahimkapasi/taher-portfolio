"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import type { PointerEvent } from "react";
import { useState } from "react";

import { Pill } from "@/components/ui/pill";

const labels = [
  { text: "Performance Marketing", mobileText: "Performance", className: "right-[5%] top-[13%] max-sm:right-0 max-sm:top-[10%] sm:right-[3%]" },
  { text: "Social Media", className: "left-0 top-[34%] max-sm:top-[31%] sm:left-[1%]" },
  { text: "Paid Ads", className: "bottom-[24%] right-[5%] hidden sm:block sm:right-[2%]" },
  { text: "Brand Growth", className: "bottom-[12%] left-[1%] hidden sm:block" },
];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [showAlternate, setShowAlternate] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 80, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 80, damping: 20 });
  const portraitX = useTransform(springX, (value) => value * 0.35);
  const portraitY = useTransform(springY, (value) => value * 0.25);
  const decorX = useTransform(springX, (value) => value * -0.22);
  const decorY = useTransform(springY, (value) => value * -0.18);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 28);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 28);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
    setShowAlternate(false);
  };

  return (
    <div
      className="absolute inset-0"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerEnter={(event) => {
        if (!shouldReduceMotion && event.pointerType !== "touch") setShowAlternate(true);
      }}
    >
      <motion.div
        className="absolute inset-x-[5%] bottom-[5%] aspect-[1/1.08] rounded-[50%] bg-accent max-sm:inset-x-[8%] max-sm:bottom-[4%] sm:inset-x-[9%] lg:inset-x-[3%] lg:bottom-[2%]"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={shouldReduceMotion ? undefined : { x: decorX, y: decorY }}
      />

      <motion.div
        className="absolute left-[2%] top-[16%] h-px w-24 bg-foreground sm:w-36"
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{ originX: 0 }}
      />

      <motion.div
        className="absolute inset-x-[2%] bottom-0 top-0 max-sm:inset-x-[4%] sm:inset-x-[5%] lg:-inset-x-[2%]"
        initial={shouldReduceMotion ? false : { opacity: 0, clipPath: "inset(100% 0 0 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        transition={{ delay: 0.28, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={shouldReduceMotion ? undefined : { x: portraitX, y: portraitY }}
      >
        <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: showAlternate ? 0 : 1, scale: showAlternate ? 1.012 : 1, x: showAlternate ? -3 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/taher-crossed-cutout.png"
            alt="Taher, Brand and Marketing Specialist"
            fill
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 58vw, 48vw"
            className="object-contain object-bottom"
          />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: showAlternate ? 1 : 0, scale: showAlternate ? 1 : 1.018, x: showAlternate ? 0 : 3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <Image
            src="/images/taher-jacket-cutout.png"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 58vw, 48vw"
            className="object-contain object-bottom"
          />
        </motion.div>
        </div>
      </motion.div>

      {labels.map((label, index) => (
        <motion.div
          key={label.text}
          className={`absolute z-10 ${label.className}`}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + index * 0.06, duration: 0.4 }}
        >
          <Pill className="border-foreground bg-foreground px-3 py-2 text-xs text-on-dark shadow-none sm:px-5 sm:py-3 sm:text-base">
            <span className="mr-2.5 size-2 rounded-full bg-accent" aria-hidden="true" />
            {label.mobileText ? <><span className="sm:hidden">{label.mobileText}</span><span className="hidden sm:inline">{label.text}</span></> : label.text}
          </Pill>
        </motion.div>
      ))}
    </div>
  );
}
