"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { CountUp } from "@/components/motion/count-up";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { motionEase } from "@/components/motion/variants";
import { Instagram } from "@/components/ui/icons";
import { Period } from "@/components/ui/period";

const services = [
  "Content strategy",
  "Editorial planning",
  "Influencer management",
  "Community engagement",
  "Paid promotions",
  "Performance optimization",
];

const smallStats = [
  { value: 15, suffix: "%", label: "Engagement" },
  { value: 35, suffix: "%", label: "Organic reach" },
  { value: 2212, suffix: "+", label: "Posts published", separator: "," },
  { value: 150, suffix: "+", label: "SKUs sold" },
  { value: 5, suffix: "%", label: "Avg. watch time" },
];

const pillars = [
  {
    title: "Strategic content",
    copy: "Content built around game launches, pre-orders, offers, reviews, memes, polls and community moments.",
  },
  {
    title: "Community first",
    copy: "A gaming community grown through timely replies, real conversation and user-generated content.",
  },
  {
    title: "Brand growth",
    copy: "McubeGames strengthened through trust, engagement, visibility and consistent publishing.",
  },
];

const viewport = { once: true, amount: 0.35 } as const;

function FollowerGrowth() {
  const path = "M16 150 C150 147 190 118 290 112 C410 106 440 40 584 22";
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-ink-2 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="t-label text-accent">Instagram followers</p>
        <p className="text-right text-[0.75rem] text-haze">Start and current values confirmed.
          <br className="hidden sm:block" /> The curve between is illustrative.</p>
      </div>
      <svg className="mt-6 h-40 w-full overflow-visible" viewBox="0 0 600 170" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff5a1f" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff5a1f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${path} L584 170 L16 170 Z`}
          fill="url(#growth-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 1, delay: 0.6 }}
        />
        <motion.path
          d={path}
          stroke="var(--accent)"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewport}
          transition={{ duration: 1.4, ease: motionEase }}
        />
      </svg>
      <div className="mt-auto flex items-end justify-between gap-6 pt-4">
        <div>
          <p className="t-num text-[2rem]">525</p>
          <p className="text-[0.8125rem] text-haze">August 2023</p>
        </div>
        <div className="text-right">
          <p className="t-num text-[clamp(4rem,9vw,7rem)] text-accent">
            <CountUp end={25} suffix="K" />
          </p>
          <p className="text-[0.8125rem] text-haze">followers today</p>
        </div>
      </div>
    </div>
  );
}

function ImpressionRings() {
  return (
    <div className="relative flex h-full min-h-72 flex-col overflow-hidden rounded-[1.75rem] bg-ink-2 p-6 sm:p-8">
      <p className="t-label text-accent">Impressions</p>
      <div className="relative grid flex-1 place-items-center py-6">
        {[1, 2, 3].map((ring) => (
          <motion.span
            key={ring}
            className="absolute aspect-square rounded-full border border-accent/40"
            style={{ width: `${30 + ring * 22}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1 - ring * 0.22, scale: 1 }}
            viewport={viewport}
            transition={{ delay: ring * 0.1, duration: 0.9, ease: motionEase }}
            aria-hidden="true"
          />
        ))}
        <p className="t-num relative text-[clamp(3.5rem,7vw,5.5rem)]">1.4M+</p>
      </div>
      <p className="text-[0.8125rem] text-haze">Confirmed impressions across the account</p>
    </div>
  );
}

export function SocialCase() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="work" aria-labelledby="work-heading" className="on-dark grain relative isolate overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -right-[15%] top-[8%] -z-10 size-[min(50rem,110vw)] rounded-full bg-accent/[0.12] blur-[130px]" aria-hidden="true" />
      <div className="site-container section-y">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MotionReveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 t-label text-paper/85">
                <Instagram className="size-4" />
                Case study: @mcube_games
              </p>
              <h2 id="work-heading" className="t-h2 mt-6">
                From 525 to 25K followers<Period />
              </h2>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <p className="t-dek mt-7 max-w-[34rem] text-haze">
                End-to-end social media for McubeGames, India&apos;s leading destination for gaming, built to grow
                visibility, community and sales.
              </p>
            </MotionReveal>
            <MotionStagger as="ul" className="mt-8 flex flex-wrap gap-2" aria-label="Services delivered">
              {services.map((service) => (
                <MotionStaggerItem
                  key={service}
                  as="li"
                  className={
                    service === "Influencer management"
                      ? "rounded-full bg-accent px-4 py-2 text-[0.875rem] font-semibold text-ink"
                      : "rounded-full border border-white/15 px-4 py-2 text-[0.875rem] font-semibold text-paper/85"
                  }
                >
                  {service}
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </div>

          <div ref={visualRef} className="relative lg:col-span-6">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 [background:var(--ring)] [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),black_calc(100%-1px))]" aria-hidden="true" />
            <motion.div data-parallax style={{ y }} className="relative mx-auto aspect-[1024/1120] w-full max-w-[36rem]">
              <Image
                src="/images/mobile-mockup.png"
                alt="McubeGames Instagram profile and posts shown across three phones: 2,212 posts and 25.3K followers"
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        <div className="mt-16 grid gap-3 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7" amount={0.2}>
            <FollowerGrowth />
          </MotionReveal>
          <MotionReveal className="lg:col-span-5" delay={0.08} amount={0.2}>
            <ImpressionRings />
          </MotionReveal>
        </div>
        <MotionStagger className="mt-3">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {smallStats.map((stat) => (
              <MotionStaggerItem key={stat.label} className="rounded-[1.5rem] bg-ink-2 p-5 last:col-span-2 sm:p-6 sm:last:col-span-1">
                <dt className="text-[0.875rem] text-haze">{stat.label}</dt>
                <dd className="t-num mt-3 text-[clamp(2.25rem,4vw,3rem)]">
                  <CountUp end={stat.value} suffix={stat.suffix} separator={stat.separator} />
                </dd>
              </MotionStaggerItem>
            ))}
          </dl>
        </MotionStagger>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <h3 className="t-h3">How the content moved</h3>
          </MotionReveal>
          <MotionStagger as="ul" className="grid gap-x-8 sm:grid-cols-3 lg:col-span-8">
            {pillars.map((pillar) => (
              <MotionStaggerItem key={pillar.title} as="li" className="border-t border-white/12 py-6">
                <p className="font-display text-[1.45rem] font-bold leading-tight tracking-[-0.02em]">{pillar.title}</p>
                <p className="mt-2 text-haze">{pillar.copy}</p>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </div>
    </section>
  );
}
