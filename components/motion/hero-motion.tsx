"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { reducedReveal, revealTransition, revealVariants, staggerVariants } from "@/components/motion/variants";

export function HeroTitle() {
  const shouldReduceMotion = useReducedMotion();
  const itemVariants = shouldReduceMotion ? reducedReveal : revealVariants["fade-up"];

  return (
    <motion.h1
      id="hero-title"
      className="font-display text-[clamp(3rem,13vw,5.5rem)] font-[850] leading-[0.84] tracking-[-0.065em] sm:text-[clamp(4.5rem,9.8vw,8.5rem)] lg:text-[clamp(5rem,8vw,7.8rem)]"
      variants={shouldReduceMotion ? undefined : staggerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.span className="block text-accent" variants={itemVariants} transition={revealTransition}>
        I&apos;m Taher
      </motion.span>
      <motion.span className="block lg:ml-[3%]" variants={itemVariants} transition={revealTransition}>
        Brand <span className="text-accent">&amp;</span>
      </motion.span>
      <motion.span className="block lg:ml-[7%]" variants={itemVariants} transition={revealTransition}>
        Marketing
      </motion.span>
      <motion.span
        className="block text-accent lg:ml-[2%]"
        variants={itemVariants}
        transition={revealTransition}
      >
        Specialist<span className="text-foreground">.</span>
      </motion.span>
    </motion.h1>
  );
}

export function ScrollCue({ children }: Readonly<{ children: ReactNode }>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
