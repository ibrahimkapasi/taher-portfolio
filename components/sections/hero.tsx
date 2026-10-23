"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import type { CSSProperties, PointerEvent } from "react";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { StoryPlayer } from "@/components/sections/story-player";
import { primaryContactAction } from "@/data/contact";
import { cn } from "@/lib/utils";

const expertise = [
  { label: "Influencer Marketing", tone: "creator" },
  { label: "Meta Ads", tone: "paid" },
  { label: "Instagram Ads", tone: "paid" },
  { label: "Google Ads", tone: "paid" },
  { label: "Social Media" },
  { label: "Website Management" },
  { label: "SEO" },
  { label: "E-commerce" },
  { label: "Analytics" },
] as const;

const lines = [
  { key: "creators", node: <span className="text-accent">Creators</span> },
  {
    key: "ads",
    node: (
      <>
        <span className="text-haze/60">&times;</span> <span>Ads</span>
      </>
    ),
  },
  {
    key: "sales",
    node: (
      <>
        <span className="text-haze/60">=</span> Sales<span className="text-accent">.</span>
      </>
    ),
  },
];

function PollSticker() {
  return (
    <div className="w-[11.5rem] -rotate-6 rounded-2xl bg-white p-3 text-ink shadow-[0_1.25rem_2.5rem_rgb(0_0_0/0.45)]">
      <p className="text-center font-display text-[1.05rem] font-extrabold leading-tight tracking-[-0.02em] [font-variation-settings:'wdth'_85]">
        Creators or ads?
      </p>
      <div className="mt-2.5 space-y-1.5 text-[0.8125rem] font-semibold">
        <p className="relative overflow-hidden rounded-lg bg-paper px-2.5 py-1.5">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-accent/25" aria-hidden="true" />
          <span className="relative flex justify-between">Creators <span className="tabular">50%</span></span>
        </p>
        <p className="relative overflow-hidden rounded-lg bg-paper px-2.5 py-1.5">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-ink/15" aria-hidden="true" />
          <span className="relative flex justify-between">Ads <span className="tabular">50%</span></span>
        </p>
      </div>
      <p className="mt-2 text-center text-[0.75rem] font-semibold text-muted">Both, always.</p>
    </div>
  );
}

export function Hero() {
  const reduceMotion = usePrefersReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18 });
  const sy = useSpring(py, { stiffness: 90, damping: 18 });
  const pollX = useTransform(sx, (v) => v * -0.6);
  const pollY = useTransform(sy, (v) => v * -0.6);
  const tagX = useTransform(sx, (v) => v * 0.8);
  const tagY = useTransform(sy, (v) => v * 0.8);
  const phoneX = useTransform(sx, (v) => v * 0.18);
  const phoneY = useTransform(sy, (v) => v * 0.18);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set(((event.clientX - rect.left) / rect.width - 0.5) * 30);
    py.set(((event.clientY - rect.top) / rect.height - 0.5) * 30);
  };

  // The load sequence runs on CSS keyframes: same markup on server and client, visible without
  // JavaScript, and smooth while the page hydrates.
  const enter = (delay: number) => ({ style: { "--d": `${delay}s` } as CSSProperties });

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="on-dark grain relative isolate overflow-hidden bg-ink text-paper"
    >
      <div className="pointer-events-none absolute -right-[18%] top-[-10%] -z-10 size-[min(60rem,120vw)] rounded-full bg-accent/[0.16] blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-[20%] bottom-[-30%] -z-10 size-[min(56rem,120vw)] rounded-full bg-accent-soft/[0.07] blur-[120px]" aria-hidden="true" />

      <div className="site-container grid min-h-[100svh] content-center items-center gap-x-6 gap-y-14 pb-14 pt-28 sm:pt-32 lg:grid-cols-12 lg:pb-16">
        <div className="relative z-10 lg:col-span-7 lg:row-start-1">
          <p
            style={enter(0).style}
            className="hero-in inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] py-1.5 pl-3 pr-4 t-label text-paper/90"
          >
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              <span className="live-ping absolute inset-0 rounded-full bg-accent" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            <span className="truncate">Digital Marketing Director at McubeGames</span>
          </p>

          <h1 id="hero-title" className="t-hero mt-7">
            <span className="sr-only">Taher: influencer marketing and Meta and Instagram ads that turn launches into sales.</span>
            {lines.map((line, i) => (
              <span key={line.key} aria-hidden="true" className="hero-in block" style={enter(0.1 + i * 0.09).style}>
                {line.node}
              </span>
            ))}
          </h1>

          <p style={enter(0.4).style} className="hero-in t-dek mt-7 max-w-[35rem] text-haze">
            I&apos;m <strong className="font-semibold text-paper">Taher</strong>. I plan influencer campaigns and run Meta and
            Instagram ads for gaming and e-commerce brands, then measure what every rupee returns.
          </p>

          <div style={enter(0.5).style} className="hero-in mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#creators"
              className="press group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-paper px-7 text-base font-semibold text-ink transition-colors duration-200 hover:bg-white"
            >
              See the campaigns
              <ArrowDown className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={primaryContactAction.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={primaryContactAction.accessibleLabel}
              className="press inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-white/15 px-7 text-base font-semibold text-paper transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.06]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp me
            </a>
          </div>
        </div>



        <div className="relative lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1" onPointerMove={onPointerMove} onPointerLeave={() => { px.set(0); py.set(0); }}>
          <div
            style={enter(0.25).style}
            className="hero-in hero-in-slow relative mx-auto aspect-[9/16] w-[min(21.5rem,84vw,calc((100svh-10rem)*0.5625))] lg:w-[min(23rem,30vw,calc((100svh-9rem)*0.5625))]"
          >
            {/* Giant story ring behind the phone */}
            <div
              className="slow-spin pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 [background:var(--ring)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),black_calc(100%-2px))]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl [background:var(--ring)] [mask:radial-gradient(farthest-side,transparent_calc(100%-14px),black_calc(100%-10px))]"
              aria-hidden="true"
            />

            <motion.div style={{ x: phoneX, y: phoneY }} className="relative h-full rounded-[2.5rem] border border-white/12 bg-ink-3 p-[7px] shadow-[0_2.5rem_6rem_rgb(0_0_0/0.6)]">
              <StoryPlayer />
            </motion.div>

            <motion.div className="absolute -left-[47%] top-[9%] hidden sm:block lg:hidden xl:block" style={{ x: pollX, y: pollY }}>
              <div className="sticker-pop" style={{ "--d": "1s" } as CSSProperties}>
                <PollSticker />
              </div>
            </motion.div>

            <motion.div className="absolute -right-[26%] top-[47%] hidden sm:block lg:hidden xl:block" style={{ x: tagX, y: tagY }}>
              <p style={{ "--d": "1.12s" } as CSSProperties} className="sticker-pop rotate-[5deg] rounded-xl bg-blend px-3.5 py-2 font-display text-[1.05rem] font-extrabold tracking-[-0.02em] text-ink shadow-[0_1rem_2rem_rgb(0_0_0/0.45)] [font-variation-settings:'wdth'_85]">
                @mcube_games
              </p>
            </motion.div>
          </div>
        </div>

        <ul
          style={enter(0.6).style}
          aria-label="What Taher works on"
          className="hero-in relative z-10 flex flex-wrap gap-2 lg:col-span-7 lg:row-start-2 lg:max-w-[40rem] lg:self-start"
        >
            {expertise.map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.8125rem] font-medium text-paper/80"
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    "tone" in item ? (item.tone === "creator" ? "bg-accent" : "bg-paper") : "bg-white/30",
                  )}
                  aria-hidden="true"
                />
                {item.label}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
