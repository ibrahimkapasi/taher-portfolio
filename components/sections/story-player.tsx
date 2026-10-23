"use client";

import { motion } from "framer-motion";
import { Camera, Gamepad2, Link2, Pause, Play, Radio, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { motionEase } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

const STORY_SECONDS = 5.5;

type Slide = {
  id: string;
  label: string;
  className: string;
  content: (active: boolean) => ReactNode;
};

/** A sticker that pops in when its slide becomes active. */
function Pop({ active, delay = 0, className, children }: { active: boolean; delay?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.22, delay: active ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

const formats = [
  { label: "Gameplay", Icon: Gamepad2 },
  { label: "Reviews", Icon: Star },
  { label: "Unboxing", Icon: Camera },
  { label: "Live", Icon: Radio },
  { label: "Memes", Icon: Sparkles },
];

const slides: Slide[] = [
  {
    id: "intro",
    label: "Intro",
    className: "bg-[radial-gradient(120%_80%_at_20%_8%,#ffb27a_0%,transparent_55%),radial-gradient(110%_90%_at_90%_95%,#ff5a1f_0%,transparent_60%),linear-gradient(160deg,#ff7d45,#4a1a08)]",
    content: (active) => (
      <>
        <Image
          src="/images/taher-jacket-cutout.png"
          alt="Taher in a black suit"
          fill
          preload
          sizes="(max-width: 1024px) 80vw, 24rem"
          className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
        />
        <Pop active={active} delay={0.1} className="absolute left-4 top-[17%]">
          <p className="-rotate-3 rounded-lg bg-white px-3 py-1.5 font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.03em] text-ink [font-variation-settings:'wdth'_80]">
            Hi, I&apos;m Taher
          </p>
        </Pop>
        <Pop active={active} delay={0.22} className="absolute inset-x-4 bottom-5">
          <p className="rounded-2xl bg-ink/75 px-4 py-3 text-[0.9375rem] font-medium leading-snug text-white backdrop-blur-md">
            I run creators and ads for gaming brands. Swipe through the highlights.
          </p>
        </Pop>
      </>
    ),
  },
  {
    id: "creators",
    label: "Influencer marketing",
    className: "bg-[radial-gradient(90%_60%_at_80%_0%,rgb(255_90_31/0.5),transparent_70%),linear-gradient(180deg,#2b2a27,#171715)]",
    content: (active) => (
      <div className="absolute inset-0 flex flex-col px-4 pb-5 pt-[22%]">
        <Pop active={active} delay={0.05}>
          <p className="inline-block -rotate-2 rounded-lg bg-accent px-3 py-1.5 font-display text-[1.4rem] font-extrabold leading-none tracking-[-0.03em] text-ink [font-variation-settings:'wdth'_80]">
            Influencer marketing
          </p>
        </Pop>
        <Pop active={active} delay={0.15} className="mt-6">
          <ul className="flex justify-between gap-1.5" aria-label="Creator content formats">
            {formats.map(({ label, Icon }) => (
              <li key={label} className="flex min-w-0 flex-col items-center gap-1.5">
                <span className="story-ring grid size-[2.9rem] place-items-center p-[2px]">
                  <span className="grid size-full place-items-center rounded-full border-2 border-ink-2 bg-ink-3 text-white">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </span>
                <span className="text-[0.6875rem] font-medium text-white/80">{label}</span>
              </li>
            ))}
          </ul>
        </Pop>
        <div className="mt-auto space-y-2">
          {["Creator shortlists", "Briefs and shoots", "Launch-day posts", "Tracked results"].map((item, index) => (
            <Pop key={item} active={active} delay={0.28 + index * 0.08}>
              <p
                className={cn(
                  "w-fit rounded-xl bg-white px-3.5 py-2 text-[0.9375rem] font-semibold text-ink",
                  index % 2 ? "ml-auto rotate-1" : "-rotate-1",
                )}
              >
                {item}
              </p>
            </Pop>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "ads",
    label: "Meta and Instagram ads",
    className: "bg-[radial-gradient(90%_60%_at_15%_100%,rgb(255_90_31/0.32),transparent_70%)] bg-paper",
    content: (active) => (
      <div className="absolute inset-0 flex flex-col px-4 pb-5 pt-[22%]">
        <Pop active={active} delay={0.05}>
          <p className="inline-block rotate-2 rounded-lg bg-ink px-3 py-1.5 font-display text-[1.4rem] font-extrabold leading-none tracking-[-0.03em] text-paper [font-variation-settings:'wdth'_80]">
            Meta &amp; Instagram ads
          </p>
        </Pop>
        <Pop active={active} delay={0.18} className="mt-auto">
          <div className="rounded-2xl bg-white p-4 text-ink shadow-[0_1rem_2rem_rgb(23_23_21/0.14)]">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.8125rem] font-semibold text-muted">Top performer</p>
              <span className="flex items-center gap-1.5 text-[0.75rem] font-semibold text-muted">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                Meta ads
              </span>
            </div>
            <p className="mt-1 font-display text-[1.15rem] font-bold leading-tight tracking-[-0.02em]">Elder Scroll Sales Ad</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-ink/10 pt-3 text-[0.75rem]">
              <div>
                <dt className="text-muted">Spend</dt>
                <dd className="tabular font-semibold">₹2,885</dd>
              </div>
              <div>
                <dt className="text-muted">Impr.</dt>
                <dd className="tabular font-semibold">14.57L</dd>
              </div>
              <div>
                <dt className="text-muted">Reach</dt>
                <dd className="tabular font-semibold">9.9L</dd>
              </div>
            </dl>
            <div className="mt-3 flex items-end justify-between rounded-xl bg-ink px-3 py-2.5 text-paper">
              <span className="text-[0.8125rem] font-semibold">Cost per 1,000 impressions</span>
              <span className="t-num text-[2rem] text-accent">₹1.98</span>
            </div>
          </div>
        </Pop>
      </div>
    ),
  },
  {
    id: "results",
    label: "Results",
    className: "bg-[radial-gradient(80%_55%_at_100%_0%,rgb(255_178_122/0.75),transparent_70%)] bg-accent",
    content: (active) => (
      <div className="absolute inset-0 flex flex-col justify-center px-5 pb-5 pt-[18%] text-ink">
        <Pop active={active} delay={0.05}>
          <p className="text-[0.9375rem] font-semibold text-ink/75">One purchase campaign</p>
        </Pop>
        <Pop active={active} delay={0.14}>
          <p className="t-num mt-2 text-[6.5rem] leading-[0.8] text-ink">95</p>
          <p className="mt-2 font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.03em] [font-variation-settings:'wdth'_80]">website purchases</p>
        </Pop>
        <Pop active={active} delay={0.26} className="mt-5">
          <p className="w-fit -rotate-2 rounded-lg bg-ink px-3 py-1.5 text-[0.9375rem] font-semibold text-white">
            at <span className="tabular">₹86.92</span> each
          </p>
        </Pop>
      </div>
    ),
  },
];

export function StoryPlayer() {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  // null until the visitor chooses; reduced-motion visitors start paused.
  const [manualPause, setManualPause] = useState<boolean | null>(null);
  const [holdPause, setHoldPause] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pressStart = useRef(0);

  const isManuallyPaused = manualPause ?? reduceMotion;
  const paused = isManuallyPaused || holdPause || offscreen;

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
    setCycle((value) => value + 1);
  };

  const press = (event: PointerEvent<HTMLButtonElement>) => {
    pressStart.current = event.timeStamp;
    setHoldPause(true);
  };
  const release = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") setHoldPause(false);
  };
  // A long press only pauses; a quick tap moves between highlights.
  const tap = (event: MouseEvent<HTMLButtonElement>, next: number) => {
    if (pressStart.current && event.timeStamp - pressStart.current > 350) return;
    go(next);
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    const onVisibility = () => setOffscreen(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={cn("relative h-full w-full select-none overflow-hidden rounded-[2rem] bg-ink-2", paused && "story-paused")}
      role="group"
      aria-roledescription="carousel"
      aria-label="Highlights from Taher's work"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHoldPause(true)}
      onPointerLeave={() => setHoldPause(false)}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <motion.div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${slide.label}`}
            aria-hidden={!active}
            className={cn("absolute inset-0", slide.className, !active && "pointer-events-none")}
            initial={false}
            animate={active ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { opacity: 0, scale: 1.03, filter: "blur(4px)" }}
            transition={{ duration: 0.38, ease: motionEase }}
          >
            {slide.content(active)}
          </motion.div>
        );
      })}

      {/* Readability scrim behind the chrome */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/55 to-transparent" aria-hidden="true" />

      {/* Tap zones */}
      <button
        type="button"
        className="absolute bottom-0 left-0 top-16 z-10 w-[35%] focus-visible:outline-offset-[-4px]"
        aria-label="Previous highlight"
        onClick={(event) => tap(event, index - 1)}
        onPointerDown={press}
        onPointerUp={release}
        onPointerCancel={() => setHoldPause(false)}
      />
      <button
        type="button"
        className="absolute bottom-0 right-0 top-16 z-10 w-[65%] focus-visible:outline-offset-[-4px]"
        aria-label="Next highlight"
        onClick={(event) => tap(event, index + 1)}
        onPointerDown={press}
        onPointerUp={release}
        onPointerCancel={() => setHoldPause(false)}
      />

      {slides[index].id === "results" && (
        <a
          href="#ads"
          className="press absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[0.9375rem] font-semibold text-accent-ink shadow-[0_0.75rem_1.5rem_rgb(23_23_21/0.18)]"
        >
          <Link2 className="size-4" aria-hidden="true" />
          See every campaign
        </a>
      )}

      {/* Progress + header */}
      <div className="absolute inset-x-0 top-0 z-20 px-2.5 pt-2.5">
        <div className="flex gap-1" aria-hidden="true">
          {slides.map((slide, i) => (
            <span key={slide.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {i < index && <span className="block h-full w-full rounded-full bg-white" />}
              {i === index && (
                <span
                  key={cycle}
                  className="story-fill block h-full w-full rounded-full bg-white"
                  style={{ ["--story-duration" as string]: `${STORY_SECONDS}s` }}
                  onAnimationEnd={() => go(index + 1)}
                />
              )}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-2.5 pl-1">
          <span className="story-ring size-8 shrink-0 p-[2px]">
            <span className="relative block size-full overflow-hidden rounded-full border-[1.5px] border-ink">
              <Image src="/images/taher-avatar.jpg" alt="" fill sizes="32px" className="object-cover" />
            </span>
          </span>
          <div className="min-w-0 leading-tight text-white">
            <p className="text-[0.8125rem] font-semibold">taher</p>
            <p className="text-[0.6875rem] text-white/75">Sponsored</p>
          </div>
          <button
            type="button"
            onClick={() => setManualPause(!isManuallyPaused)}
            className="relative z-30 ml-auto grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/15"
            aria-label={isManuallyPaused ? "Play highlights" : "Pause highlights"}
          >
            {isManuallyPaused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
