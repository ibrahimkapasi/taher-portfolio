"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export function PortraitSwap() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.figure
      className="relative mx-auto aspect-[5/4] w-full max-w-[28rem] overflow-hidden border-y-2 border-foreground bg-surface"
      initial={shouldReduceMotion ? false : { opacity: 0, clipPath: "inset(0 0 16% 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        initial={shouldReduceMotion ? false : { scale: 1.035 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/taher-skills-editorial.png"
          alt="Taher in a relaxed editorial portrait"
          fill
          sizes="(max-width: 1024px) 80vw, 30vw"
          className="object-cover"
        />
      </motion.div>
      <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 border border-foreground bg-background/95 px-3 py-2 text-[0.65rem] font-bold backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:text-xs">
        <span>Taher</span>
        <span className="text-muted">Strategy / Creative / Influence / Performance</span>
      </figcaption>
    </motion.figure>
  );
}
