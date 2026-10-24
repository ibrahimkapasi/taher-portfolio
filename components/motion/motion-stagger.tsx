"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import {
  reducedReveal,
  revealTransition,
  revealVariants,
  staggerVariants,
} from "@/components/motion/variants";
import { cn } from "@/lib/utils";

type MotionProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

export function MotionStagger({ children, className }: MotionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={shouldReduceMotion ? undefined : staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function MotionStaggerItem({ children, className }: MotionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={shouldReduceMotion ? reducedReveal : revealVariants["fade-up"]}
      transition={revealTransition}
    >
      {children}
    </motion.div>
  );
}
