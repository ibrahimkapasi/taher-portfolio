"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function SocialDevices() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-[20/21] w-full max-w-[40rem] overflow-hidden"
    >
      <motion.figure
        className="absolute inset-x-0 -top-[21.5%]"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={shouldReduceMotion ? undefined : { y: imageY }}
      >
        <Image
          src="/images/mobile-mockup.png"
          alt="McubeGames Instagram profile and social media content shown across three mobile devices"
          width={1024}
          height={1536}
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="h-auto w-full"
        />
      </motion.figure>
    </div>
  );
}
