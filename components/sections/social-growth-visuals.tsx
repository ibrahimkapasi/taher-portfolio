"use client";

import { motion, useReducedMotion } from "framer-motion";

import { CountUp } from "@/components/motion/count-up";

const reveal = { once: true, amount: 0.35 } as const;

function MetricNumber({ end, suffix = "", padStart, animate = false }: { end: number; suffix?: string; padStart?: number; animate?: boolean }) {
  if (animate) return <CountUp end={end} suffix={suffix} padStart={padStart} className="tabular-nums" />;
  return <span className="tabular-nums">{String(end).padStart(padStart ?? 0, "0")}{suffix}</span>;
}

export function SocialGrowthVisuals() {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.9;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <motion.article className="relative overflow-hidden rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-6 sm:p-8 lg:col-span-7" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={reveal}>
        <div className="flex items-start justify-between gap-4"><div><p className="text-eyebrow text-accent">Follower growth</p><p className="mt-2 text-sm text-on-dark/50">Confirmed start and current result</p></div><span className="rounded-full border border-on-dark/20 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-on-dark/50">Conceptual path</span></div>
        <svg className="mt-7 h-36 w-full overflow-visible" viewBox="0 0 600 150" fill="none" aria-hidden="true">
          <path d="M18 125 C160 122 185 94 285 92 C405 90 430 27 582 22" stroke="rgba(248,245,239,.12)" strokeWidth="3" />
          <motion.path d="M18 125 C160 122 185 94 285 92 C405 90 430 27 582 22" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" initial={reduceMotion ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={reveal} transition={{ duration: duration * 1.25, ease: [0.22, 1, 0.36, 1] }} />
          <circle cx="18" cy="125" r="7" fill="var(--surface-dark)" stroke="var(--accent)" strokeWidth="3" /><motion.circle cx="582" cy="22" r="8" fill="var(--accent)" initial={reduceMotion ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={reveal} transition={{ delay: duration * .7, type: "spring" }} />
        </svg>
        <div className="-mt-3 flex items-end justify-between gap-6"><div><strong className="font-display text-3xl font-[850]">525</strong><p className="text-xs text-on-dark/50">Aug 2023</p></div><div className="text-right"><strong className="font-display text-[clamp(3.8rem,8vw,7.5rem)] font-[850] leading-[.75] tracking-[-.07em] text-accent"><MetricNumber end={25} suffix="K" animate /></strong><p className="mt-3 font-display font-bold">followers</p></div></div>
      </motion.article>

      <motion.article className="relative min-h-80 overflow-hidden rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-6 sm:p-8 lg:col-span-5" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={reveal} transition={{ delay: .08 }}>
        <p className="text-eyebrow text-accent">Impressions / reach</p>
        <div className="relative mt-4 grid min-h-56 place-items-center">
          {[1, 2, 3].map((ring) => <motion.span key={ring} className="absolute rounded-full border border-accent/40" style={{ width: `${ring * 28}%`, aspectRatio: 1 }} initial={reduceMotion ? false : { opacity: 0, scale: .45 }} whileInView={{ opacity: 1 - ring * .16, scale: 1 }} viewport={reveal} transition={{ delay: ring * .1, duration }} />)}
          <div className="relative z-10 text-center"><strong className="block font-display text-[clamp(4rem,8vw,7rem)] font-[850] leading-none tracking-[-.07em]">1.<MetricNumber end={4} suffix="M+" /></strong><span className="mt-2 block text-sm text-on-dark/55">confirmed impressions</span></div>
        </div>
      </motion.article>

      <motion.article className="rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-6 sm:p-8 lg:col-span-4" initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={reveal}>
        <p className="text-eyebrow text-accent">Commerce output</p><div className="mt-7 grid grid-cols-6 gap-2" aria-hidden="true">{Array.from({ length: 18 }).map((_, i) => <motion.span key={i} className="aspect-square rounded-[.3rem] border border-on-dark/20 bg-accent/15" initial={reduceMotion ? false : { opacity: .15, scale: .65 }} whileInView={{ opacity: 1, scale: 1, backgroundColor: i < 13 ? "rgba(255,90,31,.7)" : "rgba(255,90,31,.15)" }} viewport={reveal} transition={{ delay: i * .025, duration: .35 }} />)}</div><strong className="mt-7 block font-display text-6xl font-[850] tracking-[-.06em] text-accent"><MetricNumber end={150} suffix="+" /></strong><p className="font-display text-lg font-bold">SKUs sold</p>
      </motion.article>

      <div className="flex min-w-0 flex-col gap-4 lg:col-span-8">
        <div className="grid overflow-hidden rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] sm:grid-cols-2 lg:grid-cols-4">
          <AnalyticsMetric value={15} suffix="%" label="Engagement" kind="radial" />
          <AnalyticsMetric value={5} suffix="%" label="Avg. watch time" kind="play" />
          <AnalyticsMetric value={35} suffix="%" label="Organic reach" kind="arc" />
          <AnalyticsMetric value={2212} suffix="+" label="Posts published" kind="posts" />
        </div>

        <motion.div
          className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-6 sm:p-8"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={reveal}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-eyebrow text-accent">Content performance loop</p>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-on-dark/50">
                A connected view of how consistent publishing supports attention, engagement and organic reach.
              </p>
            </div>
            <span className="rounded-full border border-on-dark/20 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-on-dark/45">
              Connected workflow
            </span>
          </div>

          <div className="relative mt-8 grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4 sm:gap-4">
            <motion.span className="absolute left-[8%] right-[8%] top-5 hidden h-px origin-left bg-accent/55 sm:block" initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={reveal} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true" />
            {["Publish", "Watch", "Engage", "Reach"].map((step, index) => (
              <div key={step} className="relative z-10 min-w-0">
                <span className="grid size-10 place-items-center rounded-full border border-accent/60 bg-[#252624] font-display text-sm font-[850] text-accent">
                  0{index + 1}
                </span>
                <p className="mt-3 font-display text-lg font-bold tracking-[-0.035em] text-on-dark">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function AnalyticsMetric({ value, suffix, label, kind }: { value: number; suffix: string; label: string; kind: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className="border-on-dark/15 p-5 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={reveal}>
    <div className="relative mb-6 flex h-16 items-center justify-center" aria-hidden="true">
      {kind === "radial" && <svg className="size-16 -rotate-90"><circle cx="32" cy="32" r="25" fill="none" stroke="rgba(248,245,239,.12)" strokeWidth="6"/><motion.circle cx="32" cy="32" r="25" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeDasharray="157" initial={{ strokeDashoffset: 157 }} whileInView={{ strokeDashoffset: 118 }} viewport={reveal}/></svg>}
      {kind === "play" && <><span className="grid size-14 place-items-center rounded-full border border-accent/60 text-accent">▶</span><motion.span className="absolute bottom-0 h-1 rounded-full bg-accent" initial={{ width: 0 }} whileInView={{ width: "72%" }} viewport={reveal}/></>}
      {kind === "arc" && <svg className="h-12 w-20"><motion.path d="M4 42 Q40 2 76 42" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={reveal}/></svg>}
      {kind === "posts" && <div className="grid grid-cols-5 gap-1">{Array.from({length:15}).map((_,i)=><motion.i key={i} className="size-2 bg-accent" initial={{opacity:.15}} whileInView={{opacity:1}} viewport={reveal} transition={{delay:i*.025}} />)}</div>}
    </div><strong className="font-display text-4xl font-[850] tracking-[-.05em]"><MetricNumber end={value} suffix={suffix} /></strong><p className="mt-1 text-sm text-on-dark/55">{label}</p>
  </motion.div>;
}
