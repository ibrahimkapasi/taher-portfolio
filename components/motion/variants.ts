import type { Variants } from "framer-motion";

export type RevealType = "fade-up" | "fade-in" | "image" | "scale";

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const revealVariants: Record<RevealType, Variants> = {
  "fade-up": {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-in": {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  image: {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.7 },
    visible: { clipPath: "inset(0 0 0% 0)", opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.975 },
    visible: { opacity: 1, scale: 1 },
  },
};

export const reducedReveal: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.075,
    },
  },
};

export const revealTransition = {
  duration: 0.58,
  ease: motionEase,
};
