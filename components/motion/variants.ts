import type { Variants } from "framer-motion";

export type RevealType = "fade-up" | "fade-in" | "image" | "scale" | "blur";

/** Strong ease-out for entrances; matches --ease-out in globals.css. */
export const motionEase = [0.23, 1, 0.32, 1] as const;
/** Strong ease-in-out for on-screen movement; matches --ease-in-out. */
export const motionEaseInOut = [0.77, 0, 0.175, 1] as const;

export const revealVariants: Record<RevealType, Variants> = {
  "fade-up": {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-in": {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  image: {
    hidden: { clipPath: "inset(14% -40% -40% -40%)", opacity: 0.4, y: 24 },
    visible: { clipPath: "inset(-40% -40% -40% -40%)", opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.06,
    },
  },
};

export const revealTransition = {
  duration: 0.7,
  ease: motionEase,
};
