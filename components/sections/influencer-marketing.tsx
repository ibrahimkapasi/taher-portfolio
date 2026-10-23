"use client";

import { motion } from "framer-motion";
import { BarChart3, Camera, ClipboardList, Megaphone, UsersRound, type LucideIcon } from "lucide-react";

import { MotionReveal } from "@/components/motion/motion-reveal";
import { motionEase } from "@/components/motion/variants";
import { Period } from "@/components/ui/period";

type Step = {
  title: string;
  copy: string;
  artifact: string;
  Icon: LucideIcon;
  /** Card colour moves from creator orange to paid-media ink across the sequence. */
  background: string;
  /** Text tone that keeps 4.5:1 contrast on this card. */
  dark: boolean;
};

const steps: Step[] = [
  {
    title: "Find the fit",
    copy: "Shortlist creators whose audience already plays the genre, checked for reach, engagement and brand fit.",
    artifact: "Creator shortlist",
    Icon: UsersRound,
    background: "linear-gradient(165deg,#ff5a1f 0%,#ff7d45 100%)",
    dark: false,
  },
  {
    title: "Brief and align",
    copy: "Lock the hook, key messages, deliverables and timelines, so each creator tells the launch story in their own voice.",
    artifact: "One-page brief",
    Icon: ClipboardList,
    background: "linear-gradient(165deg,#c9420f 0%,#a8360c 100%)",
    dark: true,
  },
  {
    title: "Run the shoot",
    copy: "Manage studio and on-ground shoots, capturing reels, stories and ad cuts in a single session.",
    artifact: "Shoot day",
    Icon: Camera,
    background: "linear-gradient(165deg,#8a2f0c 0%,#5e2108 100%)",
    dark: true,
  },
  {
    title: "Go live",
    copy: "Time posts to pre-orders and release day, then put paid budget behind the content that is already working.",
    artifact: "Launch calendar",
    Icon: Megaphone,
    background: "linear-gradient(165deg,#3d2a1f 0%,#2b2119 100%)",
    dark: true,
  },
  {
    title: "Measure",
    copy: "Track links, codes, reach, engagement and cost per result, and feed what worked into the next brief.",
    artifact: "Results report",
    Icon: BarChart3,
    background: "linear-gradient(165deg,#2b2a27 0%,#171715 100%)",
    dark: true,
  },
];

const reasons = [
  { word: "Trust", copy: "Players act on recommendations from creators they already watch every week." },
  { word: "Hype", copy: "Gameplay first looks build anticipation long before release day." },
  { word: "Content", copy: "One well-run shoot feeds reels, stories and ads for weeks." },
  { word: "Community", copy: "Creator posts turn comment sections into launch-day conversations." },
];

function StepCard({ step, index }: { step: Step; index: number }) {
  const { Icon } = step;
  return (
    <motion.li
      className={`group relative flex aspect-[9/14] w-[78vw] max-w-[19rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border border-white/10 p-5 shadow-[0_1.5rem_3rem_rgb(0_0_0/0.4)] sm:w-[17rem] xl:w-auto xl:max-w-none ${step.dark ? "text-white" : "text-ink"}`}
      style={{ background: step.background }}
      variants={{
        hidden: { opacity: 0, y: 36 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.75, delay: index * 0.07, ease: motionEase } },
      }}
      whileHover={{ y: -8, transition: { type: "spring", duration: 0.45, bounce: 0.2 } }}
    >
      <div className="flex gap-1" aria-hidden="true">
        {steps.map((_, i) => (
          <span key={i} className={`h-[3px] flex-1 rounded-full ${i <= index ? "bg-current" : "bg-current opacity-30"}`} />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="t-num text-[2.75rem] opacity-90">{String(index + 1).padStart(2, "0")}</span>
        <span className={`grid size-11 place-items-center rounded-full ${step.dark ? "bg-white/15" : "bg-ink/10"}`}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      <h4 className="mt-auto font-display text-[1.75rem] font-extrabold leading-[0.95] tracking-[-0.03em] [font-variation-settings:'wdth'_82]">
        {step.title}
      </h4>
      <p className="mt-3 text-[0.9375rem] leading-relaxed opacity-90">{step.copy}</p>
      <p className={`mt-5 w-fit -rotate-2 rounded-lg px-3 py-1.5 text-[0.8125rem] font-semibold transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-1 ${index === steps.length - 1 ? "bg-accent text-ink" : "bg-white text-ink"}`}>
        {step.artifact}
      </p>
    </motion.li>
  );
}

export function InfluencerMarketing() {
  return (
    <section id="creators" aria-labelledby="creators-heading" className="on-dark grain relative isolate overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -left-[20%] top-0 -z-10 size-[min(52rem,110vw)] rounded-full bg-accent/[0.13] blur-[130px]" aria-hidden="true" />

      <div className="site-container pt-[var(--section-y)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 t-label text-ink">
              <UsersRound className="size-4" aria-hidden="true" />
              Influencer marketing
            </p>
            <h2 id="creators-heading" className="t-h2 mt-6">
              Players follow people, not ads<Period />
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="t-dek text-haze">
              So my launches lean on creators. I find voices whose audience already plays the genre, brief them sharply,
              manage the shoots and time every post to release. Then I measure the results like any paid channel.
            </p>
          </MotionReveal>
        </div>

        <div className="mt-20 flex items-end justify-between gap-6">
          <h3 className="t-h3">The playbook</h3>
          <p className="t-label text-haze xl:hidden" aria-hidden="true">
            Swipe through the steps
          </p>
        </div>
      </div>

      {/* Full-bleed scroller on small screens, five-column grid on wide ones */}
      <div
        className="no-scrollbar mt-8 snap-x snap-mandatory overflow-x-auto scroll-px-[var(--gutter)] xl:overflow-visible"
        tabIndex={0}
        role="region"
        aria-label="Influencer playbook, five steps"
      >
        <motion.ol
          className="site-container flex gap-3 pb-6 xl:grid xl:grid-cols-5 xl:gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {steps.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} />
          ))}
          <li className="w-px shrink-0 xl:hidden" aria-hidden="true" />
        </motion.ol>
      </div>

      <div className="site-container section-y !pt-[clamp(4rem,8vw,7rem)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <h3 className="t-h3 lg:sticky lg:top-32">Why it lands in gaming</h3>
          </MotionReveal>
          <ul className="lg:col-span-8">
            {reasons.map((reason, index) => (
              <li key={reason.word} className="group border-t border-white/12">
                <MotionReveal delay={index * 0.05} className="grid gap-2 py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline sm:gap-8">
                  <p className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-[0.9] tracking-[-0.035em] transition-colors duration-300 [font-variation-settings:'wdth'_78] group-hover:text-accent">
                    {reason.word}.
                  </p>
                  <p className="t-dek text-haze">{reason.copy}</p>
                </MotionReveal>
              </li>
            ))}
          </ul>
        </div>

        <MotionReveal className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-blend p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 top-1/2 hidden aspect-square w-[34rem] -translate-y-1/2 rounded-full border-[3px] border-ink/15 md:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-4 top-1/2 hidden aspect-square w-[22rem] -translate-y-1/2 rounded-full border-[3px] border-ink/15 md:block"
              aria-hidden="true"
            />
            <p className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 font-display text-[9rem] font-extrabold leading-none text-ink/80 [font-variation-settings:'wdth'_75] lg:block" aria-hidden="true">
              &times;
            </p>
            <p className="max-w-[48rem] font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink [font-variation-settings:'wdth'_82]">
              Creators bring the credibility. Paid media brings the scale. Analytics keeps both accountable.
            </p>
            <a
              href="#ads"
              className="press mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-paper transition-colors duration-200 hover:bg-ink-3"
            >
              See the paid side
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
