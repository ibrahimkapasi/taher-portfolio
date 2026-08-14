"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

import { motionEase } from "@/components/motion/variants";

export function MotionProvider({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.58, ease: motionEase }}>
      {children}
    </MotionConfig>
  );
}
