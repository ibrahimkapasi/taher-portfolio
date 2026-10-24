"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Camera, ClipboardList, Megaphone, UsersRound, type LucideIcon } from "lucide-react";

import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Eyebrow } from "@/components/ui/eyebrow";

const viewport = { once: true, amount: 0.3 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

const stages: { label: string; detail: string; Icon: LucideIcon }[] = [
  { label: "Creator fit", detail: "Voices whose audience already plays the genre", Icon: UsersRound },
  { label: "Brief", detail: "Hooks, key messages and launch timing", Icon: ClipboardList },
  { label: "Shoot", detail: "Managed on set, captured for every format", Icon: Camera },
  { label: "Go live", detail: "Timed to release, extended with paid", Icon: Megaphone },
];

const signals = ["Tracked links", "Reach & engagement", "Cost per result"];

const details = [
  ["Focus", "Game launches"],
  ["Market", "India"],
  ["Formats", "Collabs & shoots"],
];

const reasons = [
  { word: "Trust", copy: "Players act on recommendations from creators they already watch." },
  { word: "Hype", copy: "Gameplay first looks build anticipation well before release day." },
  { word: "Content", copy: "One well-run shoot feeds reels, ads and social for weeks." },
  { word: "Community", copy: "Creator posts turn comment sections into launch-day conversation." },
];

function StageConnector() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative grid h-10 place-items-center md:h-auto md:w-10" aria-hidden="true">
      <motion.span
        className="h-full w-px bg-accent md:h-px md:w-full"
        initial={reduceMotion ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={viewport}
        transition={{ duration: 0.45, ease }}
      />
      <span className="absolute bottom-0 rotate-90 text-accent md:bottom-auto md:right-0 md:rotate-0">›</span>
    </div>
  );
}

function CollabFlow() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="rounded-[2rem] border border-border bg-surface p-5 shadow-[0_1.5rem_4rem_rgba(23,23,21,.06)] sm:p-8">
      <div className="mb-7 flex items-center gap-3 rounded-full border border-foreground/20 bg-background px-5 py-3">
        <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
        </span>
        <motion.span
          className="min-w-0 truncate font-display font-bold text-muted"
          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
        >
          Launch-day creator collab
        </motion.span>
        <span className="ml-auto text-eyebrow text-accent">Live</span>
      </div>

      <div className="grid items-stretch md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {stages.map(({ label, detail, Icon }, index) => (
          <div key={label} className="contents">
            <motion.div
              className="rounded-2xl border border-border bg-background p-5"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ delay: index * 0.1 }}
            >
              <div className="mb-7 grid size-10 place-items-center rounded-full bg-foreground text-background">
                <Icon className="size-4" aria-hidden="true" />
              </div>
              <strong className="font-display text-xl font-bold">{label}</strong>
              <p className="mt-1 text-sm text-muted">{detail}</p>
            </motion.div>
            {index < stages.length - 1 && <StageConnector />}
          </div>
        ))}
      </div>

      <motion.div
        className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-accent/60 p-4"
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewport}
        transition={{ delay: 0.45 }}
      >
        <span className="mr-2 text-eyebrow text-accent">Measured like paid media</span>
        {signals.map((signal) => (
          <span key={signal} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-bold">
            {signal}
          </span>
        ))}
      </motion.div>

      <p className="mt-5 text-xs text-muted">Illustrative workflow. No creator names or campaign results are implied.</p>
    </div>
  );
}

function DetailStrip() {
  return (
    <div className="mt-7 flex flex-col border-y border-border sm:flex-row">
      {details.map(([label, value], index) => (
        <div
          key={label}
          className={`flex-1 py-3.5 sm:px-5 ${index ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}
        >
          <span className="text-eyebrow text-muted">{label}</span>
          <strong className="mt-1 block text-sm">{value}</strong>
        </div>
      ))}
    </div>
  );
}

export function InfluencerMarketing() {
  return (
    <section
      id="influencer-marketing"
      aria-labelledby="influencer-heading"
      className="chapter-handoff relative overflow-hidden bg-background text-foreground"
    >
      <Section
        className="relative border-b border-border !py-[clamp(4rem,8vw,8rem)] md:min-h-[62vh]"
        containerClassName="flex items-end md:min-h-[inherit]"
      >
        <div className="w-full py-1 sm:py-4">
          <MotionReveal>
            <Eyebrow className="mb-5 text-accent">Creator Marketing / Influencers</Eyebrow>
          </MotionReveal>
          <div className="grid items-end gap-6 sm:gap-7 lg:grid-cols-12">
            <MotionReveal delay={0.06} className="lg:col-span-8">
              <h2
                id="influencer-heading"
                className="font-display text-[clamp(2.85rem,11vw,10.5rem)] font-[850] leading-[.78] tracking-[-.075em] sm:leading-[.76] sm:tracking-[-.085em]"
              >
                Influencers<span className="text-accent">.</span>
                <br />
                Voices that sell<span className="text-accent">.</span>
              </h2>
            </MotionReveal>
            <MotionReveal delay={0.14} className="lg:col-span-4 lg:pb-3">
              <p className="max-w-md text-body text-muted">
                Partnerships run with a performance marketer&apos;s discipline: the right creators, sharp briefs,
                managed shoots and results tracked like any paid channel.
              </p>
            </MotionReveal>
          </div>
        </div>
      </Section>

      <Section className="relative border-b border-border !py-[clamp(4rem,7.5vw,7.5rem)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <Eyebrow className="mb-5 text-accent">01 / The playbook</Eyebrow>
            <h3 className="font-display text-[clamp(3rem,6vw,6rem)] font-[850] leading-[.84] tracking-[-.065em]">
              From brief
              <br />
              to buzz<span className="text-accent">.</span>
            </h3>
            <p className="mt-6 max-w-sm text-muted">
              One connected loop: find creators who fit the game, brief them sharply, run the shoot and land the
              content on launch day.
            </p>
            <DetailStrip />
          </MotionReveal>
          <div className="lg:col-span-8">
            <CollabFlow />
          </div>
        </div>
      </Section>

      <Section className="relative border-b border-border bg-surface !py-[clamp(4rem,7.5vw,7.5rem)]">
        <MotionReveal className="mb-10 grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-4 text-accent">02 / Why gaming listens</Eyebrow>
            <h3 className="font-display text-[clamp(2.75rem,5vw,5rem)] font-[850] leading-[.86] tracking-[-.06em]">
              Players follow
              <br />
              people, not ads<span className="text-accent">.</span>
            </h3>
          </div>
          <p className="max-w-xl text-body text-muted lg:col-span-4 lg:col-start-9">
            In gaming, the loudest recommendation comes from someone already playing. That is where creator work
            earns its place in the media mix.
          </p>
        </MotionReveal>

        <MotionStagger className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <MotionStaggerItem
              key={reason.word}
              className="border-b border-border py-6 sm:px-5 sm:py-8 sm:odd:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
              <h4 className="mt-4 font-display text-[clamp(2.25rem,3.2vw,3.25rem)] font-[850] leading-none tracking-[-.055em]">
                {reason.word}
                <span className="text-accent">.</span>
              </h4>
              <p className="mt-3 max-w-xs leading-relaxed text-muted">{reason.copy}</p>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </Section>

      <div className="bg-foreground text-on-dark">
        <div className="site-container grid gap-5 py-[clamp(3rem,5vw,4.5rem)] lg:grid-cols-12 lg:items-center">
          <Eyebrow className="text-accent lg:col-span-3">Creators + paid + data</Eyebrow>
          <p className="font-display text-[clamp(1.8rem,3.5vw,3.75rem)] font-[800] leading-[.98] tracking-[-.05em] lg:col-span-8 lg:col-start-5">
            Creators bring the credibility, paid media brings the scale, and analytics keeps both accountable.
          </p>
        </div>
      </div>
      <div className="site-container flex items-center justify-end gap-4 py-6 text-eyebrow text-muted">
        <span className="h-px min-w-16 max-w-48 flex-1 bg-border" />
        <span className="text-foreground">Next / Performance at a glance</span>
      </div>
    </section>
  );
}
