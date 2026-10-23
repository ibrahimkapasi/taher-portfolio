"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { revealTransition, revealVariants, staggerVariants, type RevealType } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

type MotionProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

const containers = { div: motion.div, ul: motion.ul, ol: motion.ol, dl: motion.dl } as const;
const items = { div: motion.div, li: motion.li } as const;

export function MotionStagger({
  children,
  className,
  amount = 0.2,
  as = "div",
  ...rest
}: MotionProps & { amount?: number; as?: keyof typeof containers; "aria-label"?: string }) {
  const Component = containers[as];

  return (
    <Component
      className={cn(className)}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function MotionStaggerItem({
  children,
  className,
  type = "fade-up",
  as = "div",
}: MotionProps & { type?: RevealType; as?: keyof typeof items }) {
  const Component = items[as];

  return (
    <Component
      className={cn(className)}
      variants={revealVariants[type]}
      transition={revealTransition}
    >
      {children}
    </Component>
  );
}
