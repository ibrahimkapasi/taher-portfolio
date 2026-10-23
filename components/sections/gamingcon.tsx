"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { CountUp } from "@/components/motion/count-up";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Period } from "@/components/ui/period";

const responsibilities = [
  {
    title: "Event strategy and planning",
    copy: "Planned and executed GamingCon Bharat participation for 3 consecutive years.",
  },
  {
    title: "Booth design and execution",
    copy: "Designed engaging booths that reflected the brand and attracted strong visitor footfall.",
  },
  {
    title: "Hosting and engagement",
    copy: "Hosted activities, interacted with audiences and helped create memorable brand experiences.",
  },
  {
    title: "Participant engagement",
    copy: "Organized games, contests, giveaways and activities to drive participation.",
  },
  {
    title: "Content and amplification",
    copy: "Managed influencer collaborations and on-ground shoots, turning live moments into content that travelled far beyond the event floor.",
  },
];

const impact = [
  { end: 3, suffix: "+", pad: 2, label: "Successful participations" },
  { end: 500, suffix: "+", label: "Participants engaged" },
  { end: 200, suffix: "K+", label: "Impressions via events, social and campaigns" },
];

function Collage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const leftY = useTransform(scrollYProgress, [0, 1], [50, -30]);
  const rightY = useTransform(scrollYProgress, [0, 1], [10, -60]);

  return (
    <div ref={ref} className="relative pb-16 pt-6 sm:pb-20">
      <motion.figure
        data-parallax
        style={{ y: mainY }}
        className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_2rem_4rem_rgb(23_23_21/0.18)]"
      >
        <Image
          src="/projects/gamingcon/stage-hd.png"
          alt="Crowd gathered in front of the main stage at GamingCon Bharat"
          fill
          sizes="(max-width: 1024px) 92vw, 50vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-accent px-2.5 py-1 text-[0.8125rem] font-bold tracking-[0.04em] text-ink">
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="live-ping absolute inset-0 rounded-full bg-ink" />
            <span className="relative size-1.5 rounded-full bg-ink" />
          </span>
          LIVE
        </span>
      </motion.figure>

      <motion.figure
        data-parallax
        style={{ y: leftY }}
        className="absolute -bottom-4 left-3 w-[5.5rem] -rotate-[5deg] rounded-xl bg-white p-1.5 pb-5 shadow-[0_1.25rem_2.5rem_rgb(23_23_21/0.25)] sm:left-8 sm:w-[8.5rem]"
      >
        <div className="relative aspect-[1/2] overflow-hidden rounded-lg">
          <Image src="/projects/gamingcon/booth.jpg" alt="McubeGames booth display at GamingCon Bharat" fill sizes="136px" className="object-cover" />
        </div>
        <figcaption className="absolute inset-x-0 bottom-1 text-center text-[0.6875rem] font-semibold text-muted">The booth</figcaption>
      </motion.figure>

      <motion.figure
        data-parallax
        style={{ y: rightY }}
        className="absolute -bottom-8 right-3 w-[5.5rem] rotate-[4deg] rounded-xl bg-white p-1.5 pb-5 shadow-[0_1.25rem_2.5rem_rgb(23_23_21/0.25)] sm:right-10 sm:w-[8.5rem]"
      >
        <div className="relative aspect-[1/2] overflow-hidden rounded-lg">
          <Image src="/projects/gamingcon/visitors.jpg" alt="Visitors browsing games at the McubeGames stall" fill sizes="136px" className="object-cover" />
        </div>
        <figcaption className="absolute inset-x-0 bottom-1 text-center text-[0.6875rem] font-semibold text-muted">The crowd</figcaption>
      </motion.figure>
    </div>
  );
}

export function GamingCon() {
  return (
    <section id="gamingcon" aria-labelledby="gamingcon-heading" className="section-y relative overflow-hidden bg-paper text-ink">
      <div className="site-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <MotionReveal>
              <h2 id="gamingcon-heading" className="t-h2">
                GamingCon Bharat, three years running<Period />
              </h2>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <p className="t-dek mt-7 max-w-[32rem] text-muted">
                For three years I&apos;ve shaped McubeGames&apos; presence at GamingCon Bharat, from strategy and booth
                execution to live engagement and real-time amplification.
              </p>
            </MotionReveal>
          </div>
          <MotionReveal type="image" className="lg:col-span-7">
            <Collage />
          </MotionReveal>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <h3 className="t-h3 lg:sticky lg:top-32">From floor plan to full room</h3>
          </MotionReveal>
          <MotionStagger as="ol" className="lg:col-span-8">
            {responsibilities.map((item, index) => (
              <MotionStaggerItem
                key={item.title}
                as="li"
                className="group grid grid-cols-[3.25rem_minmax(0,1fr)] gap-4 border-t border-ink/12 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.2fr)] sm:items-baseline sm:gap-6"
              >
                <span className="t-num text-[1.75rem] text-ink/25 transition-colors duration-300 group-hover:text-accent-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-display text-[1.4rem] font-bold leading-tight tracking-[-0.02em]">{item.title}</p>
                <p className="col-start-2 text-muted sm:col-start-auto">{item.copy}</p>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>

        <MotionReveal className="mt-16">
          <dl className="grid overflow-hidden rounded-[2rem] bg-ink text-paper sm:grid-cols-3">
            {impact.map((stat, index) => (
              <div
                key={stat.label}
                className={`p-7 sm:p-9 ${index ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}
              >
                <dt className="max-w-[14rem] text-[0.9375rem] text-haze">{stat.label}</dt>
                <dd className="t-num mt-4 text-[clamp(3.25rem,6vw,5rem)] text-accent">
                  <CountUp end={stat.end} suffix={stat.suffix} padStart={stat.pad} />
                </dd>
              </div>
            ))}
          </dl>
        </MotionReveal>
      </div>
    </section>
  );
}
