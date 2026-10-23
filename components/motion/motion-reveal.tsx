"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { revealTransition, revealVariants, type RevealType } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

type MotionRevealProps = Readonly<{
  children: ReactNode;
  className?: string;
  delay?: number;
  type?: RevealType;
  amount?: number;
}>;

export function MotionReveal({
  children,
  className,
  delay = 0,
  type = "fade-up",
  amount = 0.24,
}: MotionRevealProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={revealVariants[type]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ ...revealTransition, delay, duration: type === "image" ? 1 : revealTransition.duration }}
    >
      {children}
    </motion.div>
  );
}
