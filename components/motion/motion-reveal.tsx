"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import {
  reducedReveal,
  revealTransition,
  revealVariants,
  type RevealType,
} from "@/components/motion/variants";
import { cn } from "@/lib/utils";

type MotionRevealProps = Readonly<{
  children: ReactNode;
  className?: string;
  delay?: number;
  type?: RevealType;
}>;

export function MotionReveal({
  children,
  className,
  delay = 0,
  type = "fade-up",
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={shouldReduceMotion ? reducedReveal : revealVariants[type]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.24 }}
      transition={{ ...revealTransition, delay, duration: type === "image" ? 0.72 : revealTransition.duration }}
    >
      {children}
    </motion.div>
  );
}
