"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Eyebrow } from "@/components/ui/eyebrow";

const responsibilities = [
  {
    number: "01",
    title: "Event Strategy & Planning",
    copy: "Planned and executed GamingCon Bharat participation for 3 consecutive years.",
  },
  {
    number: "02",
    title: "Booth Design & Execution",
    copy: "Designed engaging booths that reflected the brand and attracted strong visitor footfall.",
  },
  {
    number: "03",
    title: "Hosting & Engagement",
    copy: "Hosted activities, interacted with audiences, and helped create memorable brand experiences.",
  },
  {
    number: "04",
    title: "Participant Engagement",
    copy: "Organized games, contests, giveaways, and activities to drive participation.",
  },
  {
    number: "05",
    title: "Content & Amplification",
    copy: "Managed influencer collaborations and on-ground shoots, turning live moments into content that travelled far beyond the event floor.",
  },
];

function EventPhotography() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const leftY = useTransform(scrollYProgress, [0, 1], [20, -10]);
  const rightY = useTransform(scrollYProgress, [0, 1], [8, -18]);

  return (
    <div ref={ref} className="relative mx-auto h-[clamp(25rem,125vw,34rem)] max-w-[46rem] sm:h-[40rem] lg:h-[40rem]">
      <span className="absolute left-0 top-[8%] font-display text-[clamp(4rem,10vw,8rem)] font-[850] leading-none tracking-[-0.08em] text-accent" aria-hidden="true">LIVE</span>
      <motion.figure
        className="absolute left-[14%] top-[12%] z-10 h-[72%] w-[66%] overflow-hidden border-[0.35rem] border-background bg-foreground shadow-[0_2rem_5rem_rgba(23,23,21,0.2)] sm:left-[25%] sm:w-[48%] sm:border-[0.55rem]"
        style={reduceMotion ? undefined : { y: mainY }}
        initial={reduceMotion ? false : { clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src="/projects/gamingcon/stage-hd.png" alt="Gaming convention stage with attendees gathered in front" fill sizes="(max-width: 768px) 58vw, 28vw" className="object-cover" />
      </motion.figure>

      <motion.figure className="absolute bottom-[4%] left-0 z-20 h-[36%] w-[42%] -rotate-[2deg] overflow-hidden border-[0.3rem] border-background shadow-2xl sm:h-[40%] sm:w-[34%] sm:border-[0.45rem]" style={reduceMotion ? undefined : { y: leftY }}>
        <Image src="/projects/gamingcon/booth.jpg" alt="McubeGames display at GamingCon Bharat" fill sizes="(max-width: 768px) 38vw, 20vw" className="object-cover" />
      </motion.figure>

      <motion.figure className="absolute right-0 top-[30%] z-20 h-[38%] w-[39%] rotate-[1.5deg] overflow-hidden border-[0.3rem] border-background shadow-2xl sm:top-[27%] sm:h-[43%] sm:w-[32%] sm:border-[0.45rem]" style={reduceMotion ? undefined : { y: rightY }}>
        <Image src="/projects/gamingcon/visitors.jpg" alt="Visitors engaging at the McubeGames booth" fill sizes="(max-width: 768px) 36vw, 19vw" className="object-cover" />
      </motion.figure>

      <div className="absolute bottom-[2%] right-[5%] h-px w-[32%] bg-accent" aria-hidden="true" />
      <span className="absolute bottom-0 right-0 text-eyebrow text-muted">03 views / on the floor</span>
    </div>
  );
}

export function GamingCon() {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const stepImages = ["/projects/gamingcon/stage-hd.png", "/projects/gamingcon/booth.jpg", "/projects/gamingcon/stage-hd.png", "/projects/gamingcon/visitors.jpg", "/projects/gamingcon/visitors.jpg"];
  return (
    <section id="gamingcon" aria-labelledby="gamingcon-heading" className="chapter-handoff chapter-handoff-light relative overflow-hidden border-b border-border bg-background">
      <Section className="relative !pb-[clamp(3rem,6vw,5.5rem)] !pt-[clamp(4rem,8vw,8rem)]">
        <motion.span className="pointer-events-none absolute inset-x-0 top-[5rem] whitespace-nowrap text-center font-display text-[clamp(6.5rem,14.5vw,16rem)] font-[850] leading-none tracking-[-0.09em] text-foreground/[0.09] [-webkit-text-stroke:1px_rgba(255,90,31,.2)]" aria-hidden="true" initial={reduceMotion ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>GAMINGCON</motion.span>

        <div className="relative grid items-end gap-8 pt-[clamp(2rem,5vw,4.5rem)] lg:min-h-[60vh] lg:grid-cols-12">
          <div className="lg:col-span-6 lg:pb-6">
            <MotionReveal><Eyebrow className="mb-5 text-accent">Brand Activation / Live Events</Eyebrow></MotionReveal>
            <MotionReveal delay={0.08}>
              <h2 id="gamingcon-heading" className="font-display text-[clamp(2.75rem,13vw,10.5rem)] font-[850] leading-[0.78] tracking-[-0.075em] sm:leading-[0.72] sm:tracking-[-0.085em]">
                GamingCon<br /><span className="text-accent">Bharat.</span>
              </h2>
            </MotionReveal>
            <MotionReveal delay={0.16} className="mt-6 max-w-xl border-l-2 border-accent pl-5">
              <p className="text-body text-muted">For the past 3 years, Taher has helped shape McubeGames&apos; GamingCon Bharat presence - from strategy and booth execution to live engagement and real-time amplification.</p>
            </MotionReveal>
          </div>
          <MotionReveal type="image" className="lg:col-span-6"><EventPhotography /></MotionReveal>
        </div>
      </Section>

      <Section className="border-t border-border !py-[clamp(4rem,7.5vw,7.5rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <MotionReveal><Eyebrow className="mb-5 text-accent">What I did / 01-05</Eyebrow></MotionReveal>
              <MotionReveal delay={0.08}>
                <h3 className="font-display text-[clamp(3.25rem,6vw,6.5rem)] font-[850] leading-[0.82] tracking-[-0.065em]">From floor plan<br />to full room<span className="text-accent">.</span></h3>
                <p className="mt-5 max-w-sm text-body text-muted">The work moved through one connected live-event system: plan the presence, build the space, host the crowd, invite participation, then carry the energy beyond the floor.</p>
              </MotionReveal>
              <div className="mt-7 hidden items-center gap-3 lg:flex"><span className="h-px flex-1 bg-accent" /><span className="text-eyebrow text-muted">Live / Gaming / Community</span></div>
            </div>
          </div>

          <div className="relative lg:col-span-7 lg:col-start-6">
            <div className="relative mb-6 h-52 overflow-hidden rounded-[1.5rem] border border-border sm:h-64">
              {stepImages.map((src, index) => <motion.figure key={`${src}-${index}`} className="absolute inset-0" animate={{ opacity: activeStep === index ? 1 : 0, scale: activeStep === index ? 1 : 1.045, x: activeStep === index ? 0 : (index % 2 ? 12 : -12) }} transition={{ duration: reduceMotion ? 0 : .55, ease: [0.22, 1, 0.36, 1] }}><Image src={src} alt="" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></motion.figure>)}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent" /><span className="absolute bottom-4 left-5 text-eyebrow text-white">Active view / {responsibilities[activeStep].number}</span>
            </div>
          <MotionStagger className="relative">
            <span className="absolute bottom-0 left-[1.9rem] top-0 w-px bg-accent/45 sm:left-[2.5rem]" aria-hidden="true" />
            {responsibilities.map((item) => (
              <MotionStaggerItem key={item.number} className="group relative grid min-w-0 grid-cols-[3.5rem_minmax(0,1fr)] gap-3 border-b border-border py-6 first:border-t sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:gap-4 sm:py-8">
                <motion.div onViewportEnter={() => setActiveStep(Number(item.number) - 1)} viewport={{ amount: .7 }} className="contents">
                <motion.span animate={{ backgroundColor: activeStep === Number(item.number) - 1 ? "var(--accent)" : "var(--background)", color: activeStep === Number(item.number) - 1 ? "var(--foreground)" : "var(--accent)", scale: activeStep === Number(item.number) - 1 ? 1 : .88 }} className="relative z-10 flex size-14 items-center justify-center font-display text-2xl font-[850] tracking-[-0.05em] sm:size-20 sm:text-4xl">{item.number}</motion.span>
                <div className="min-w-0 pt-1 sm:pt-2">
                  <motion.h4 animate={{ x: activeStep === Number(item.number) - 1 ? 8 : 0, opacity: activeStep === Number(item.number) - 1 ? 1 : .62 }} className="font-display text-[clamp(1.55rem,3vw,3rem)] font-[800] leading-[0.95] tracking-[-0.045em]">{item.title}</motion.h4>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted sm:text-lg">{item.copy}</p>
                </div>
                </motion.div>
              </MotionStaggerItem>
            ))}
          </MotionStagger></div>
        </div>
      </Section>

      <div className="bg-accent text-foreground">
        <div className="site-container py-[clamp(4rem,7vw,6.5rem)]">
          <MotionReveal className="mb-7 flex items-end justify-between gap-5 border-b border-foreground/35 pb-4">
            <h3 className="font-display text-[clamp(3rem,6vw,6rem)] font-[850] leading-none tracking-[-0.065em]">Impact, live<span className="text-background">.</span></h3>
            <span className="hidden text-eyebrow sm:block">Event scale / confirmed results</span>
          </MotionReveal>
          <ImpactVisuals />
        </div>
      </div>

      <div className="site-container flex items-center gap-4 py-6 text-eyebrow text-muted"><span>Next chapter</span><span className="h-px flex-1 bg-border" /><span className="text-foreground">Physical activation → Performance advertising</span></div>
    </section>
  );
}

function ImpactVisuals() {
  const reduceMotion = useReducedMotion();
  const viewport = { once: true, amount: .35 } as const;
  return <div className="grid gap-4 lg:grid-cols-12">
    <motion.article className="rounded-[1.75rem] border border-foreground/30 bg-background/20 p-6 lg:col-span-4" initial={reduceMotion ? false : {opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={viewport}>
      <p className="text-eyebrow">Participation progression</p><div className="my-9 flex items-center gap-3" aria-hidden="true">{["01","02","03+"].map((n,i)=><div key={n} className="contents"><motion.span className="grid size-14 place-items-center rounded-full border-2 border-foreground font-display text-lg font-bold" initial={{scale:.6,opacity:0}} whileInView={{scale:1,opacity:1,backgroundColor:i===2?"var(--foreground)":"rgba(0,0,0,0)",color:i===2?"var(--accent)":"var(--foreground)"}} viewport={viewport} transition={{delay:i*.12}}>{n}</motion.span>{i<2&&<motion.i className="h-0.5 flex-1 bg-foreground" initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={viewport}/>}</div>)}</div>
      <strong className="font-display text-6xl font-[850] tracking-[-.06em] tabular-nums">03+</strong><p className="mt-2 font-display text-lg font-bold">Successful participations</p>
    </motion.article>
    <motion.article className="rounded-[1.75rem] border border-foreground/30 bg-background/20 p-6 lg:col-span-4" initial={reduceMotion ? false : {opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={viewport} transition={{delay:.08}}>
      <p className="text-eyebrow">Crowd engaged</p><div className="my-8 grid grid-cols-10 gap-2" aria-hidden="true">{Array.from({length:40}).map((_,i)=><motion.i key={i} className="aspect-square rounded-full bg-foreground" initial={{opacity:.1,scale:.5}} whileInView={{opacity:i<34?1:.25,scale:1}} viewport={viewport} transition={{delay:i*.018}} />)}</div><strong className="font-display text-6xl font-[850] tracking-[-.06em] tabular-nums">500+</strong><p className="mt-2 font-display text-lg font-bold">Participants engaged</p>
    </motion.article>
    <motion.article className="rounded-[1.75rem] border border-foreground/30 bg-background/20 p-6 lg:col-span-4" initial={reduceMotion ? false : {opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={viewport} transition={{delay:.16}}>
      <p className="text-eyebrow">Reach beyond the floor</p><div className="my-8 flex items-center justify-between gap-2 text-[.62rem] font-bold uppercase tracking-wider" aria-hidden="true">{["Event","Social","Campaigns"].map((n,i)=><div key={n} className="contents"><motion.span initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={viewport} transition={{delay:i*.14}}>{n}</motion.span>{i<2&&<motion.span className="h-px flex-1 bg-foreground" initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={viewport}/>}</div>)}</div><strong className="font-display text-6xl font-[850] tracking-[-.06em] tabular-nums">200K+</strong><p className="mt-2 font-display text-lg font-bold leading-tight">Impressions via events, social media & campaigns</p>
    </motion.article>
  </div>;
}
