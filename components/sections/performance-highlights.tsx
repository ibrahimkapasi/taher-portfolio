"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const viewport = { once: true, amount: 0.3 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

function Number({ end, suffix = "", decimals = 0, delay = 0 }: { end: number; suffix?: string; decimals?: number; delay?: number }) {
  void delay;
  return <span className="tabular-nums">{end.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

function NetworkPaths() {
  const reduceMotion = useReducedMotion();
  const paths = ["M500 320 C380 245 330 190 185 160", "M500 320 C630 245 685 190 815 155", "M500 320 C375 395 325 455 180 485", "M500 320 C635 390 690 455 820 485"];
  return <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1000 640" fill="none" aria-hidden="true">{paths.map((d,index)=><g key={d}><path d={d} stroke="rgba(248,245,239,.12)" strokeWidth="2"/><motion.path d={d} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" initial={reduceMotion?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={viewport} transition={{duration:.8,delay:.25+index*.13,ease}}/></g>)}</svg>;
}

function ReachCore() {
  const reduceMotion=useReducedMotion();
  return <motion.article className="relative z-10 mx-auto grid aspect-square w-[88%] max-w-[24rem] place-items-center rounded-full border border-accent/40 bg-[#151614] px-5 text-center shadow-[0_0_7rem_rgba(255,90,31,.12)] sm:w-full lg:col-start-2 lg:row-start-2" initial={reduceMotion?false:{opacity:0,scale:.72}} whileInView={{opacity:1,scale:1}} viewport={viewport} transition={{duration:.85,ease}}>
    {[1,2,3].map(ring=><motion.span key={ring} className="absolute rounded-full border border-accent/25" style={{width:`${68+ring*18}%`,aspectRatio:1}} initial={reduceMotion?false:{opacity:0,scale:.55}} whileInView={{opacity:.62-ring*.12,scale:1}} viewport={viewport} transition={{delay:ring*.1,duration:.8,ease}}/>)}
    <div className="relative min-w-0"><span className="text-eyebrow text-accent">Reach / Paid Search</span><strong className="mt-4 block font-display text-[clamp(3.25rem,16vw,8.5rem)] font-[850] leading-[.72] tracking-[-.08em] text-on-dark"><Number end={1.93} suffix="M" decimals={2}/></strong><p className="mt-5 font-display text-base font-bold text-on-dark sm:text-xl">Google Ads Impressions</p></div>
  </motion.article>;
}

function CommunityNode() {
  const reduceMotion=useReducedMotion();
  return <ImpactNode className="lg:col-start-1 lg:row-start-1" eyebrow="Community" delay={.2}><svg className="mb-5 h-16 w-full" viewBox="0 0 240 64" fill="none" aria-hidden="true"><motion.path d="M6 55 C70 54 86 39 126 37 C172 35 182 12 234 8" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" initial={reduceMotion?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={viewport} transition={{delay:.3,duration:.8,ease}}/><circle cx="6" cy="55" r="5" fill="var(--foreground)"/><circle cx="234" cy="8" r="6" fill="var(--accent)"/></svg><div className="flex items-end justify-between gap-5"><div><strong className="font-display text-2xl font-[850]">525</strong><span className="block text-xs text-muted">Aug 2023</span></div><span className="pb-2 text-accent">→</span><div className="text-right"><strong className="font-display text-6xl font-[850] tracking-[-.06em]"><Number end={25} suffix="K" delay={200}/></strong><span className="block font-bold">Followers</span></div></div></ImpactNode>;
}

function AudienceNode() {
  const reduceMotion=useReducedMotion();
  return <ImpactNode className="lg:col-start-3 lg:row-start-1" eyebrow="Audience" delay={.34}><div className="relative mb-5 h-24" aria-hidden="true">{[74,54,34].map((size,index)=><motion.span key={size} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/25" style={{width:size,height:size}} initial={reduceMotion?false:{scale:.3,opacity:0}} whileInView={{scale:1,opacity:1}} viewport={viewport} transition={{delay:.4+index*.1}}/>)}<div className="absolute inset-x-[12%] bottom-0 grid grid-cols-9 gap-1">{Array.from({length:18}).map((_,i)=><motion.i key={i} className="aspect-square rounded-full bg-accent" initial={{opacity:0,scale:0}} whileInView={{opacity:i<14?1:.35,scale:1}} viewport={viewport} transition={{delay:.42+i*.02}}/>)}</div></div><strong className="font-display text-6xl font-[850] tracking-[-.06em]"><Number end={727} suffix="K" delay={340}/></strong><p className="font-display text-lg font-bold">New Users</p></ImpactNode>;
}

function ConversionNode() {
  const reduceMotion=useReducedMotion();
  return <ImpactNode className="lg:col-start-1 lg:row-start-3" eyebrow="Conversion" delay={.48}><div className="mb-5 flex items-center gap-1" aria-hidden="true">{Array.from({length:9}).map((_,i)=><motion.i key={i} className={`h-3 flex-1 rounded-full ${i>5?"bg-accent":"bg-foreground/15"}`} initial={reduceMotion?false:{scaleX:0}} whileInView={{scaleX:1}} viewport={viewport} transition={{delay:.5+i*.045}}/>)}<motion.span className="ml-2 grid size-9 place-items-center rounded-full bg-foreground text-background" initial={{scale:0,rotate:-20}} whileInView={{scale:1,rotate:0}} viewport={viewport} transition={{delay:.85}}>✓</motion.span></div><strong className="font-display text-6xl font-[850] tracking-[-.06em]"><Number end={4.17} suffix="K" decimals={2} delay={480}/></strong><p className="font-display text-lg font-bold">Conversions</p></ImpactNode>;
}

function PurchaseNode() {
  const reduceMotion=useReducedMotion();
  return <ImpactNode className="!border-accent !bg-[#20201e] !text-on-dark lg:col-start-3 lg:row-start-3" eyebrow="Business outcome" delay={.62}><div className="mb-5 flex items-center justify-between" aria-hidden="true"><motion.span className="grid size-12 place-items-center rounded-full bg-accent text-2xl text-foreground" initial={reduceMotion?false:{scale:0,rotate:-20}} whileInView={{scale:1,rotate:0}} viewport={viewport} transition={{delay:.68,type:"spring"}}>✓</motion.span><div className="grid grid-cols-4 gap-1">{Array.from({length:12}).map((_,i)=><motion.i key={i} className="size-2 bg-accent" initial={{opacity:.15}} whileInView={{opacity:1}} viewport={viewport} transition={{delay:.7+i*.025}}/>)}</div></div><strong className="font-display text-6xl font-[850] tracking-[-.06em] text-accent"><Number end={95} delay={620}/></strong><p className="font-display text-lg font-bold text-on-dark">Website Purchases</p></ImpactNode>;
}

function ImpactNode({children,className="",eyebrow,delay,inverted=false}:{children:React.ReactNode;className?:string;eyebrow:string;delay:number;inverted?:boolean}) {
  const reduceMotion=useReducedMotion();
  return <motion.article className={`relative z-10 self-center rounded-[1.75rem] border border-on-dark/20 bg-on-dark/[0.055] p-6 backdrop-blur-sm ${className}`} initial={reduceMotion?false:{opacity:0,y:25,scale:.96}} whileInView={{opacity:1,y:0,scale:1}} viewport={viewport} transition={{delay,duration:.65,ease}}><span className={`text-eyebrow ${inverted?"text-foreground/60":"text-accent"}`}>{eyebrow}</span><div className="mt-6">{children}</div></motion.article>;
}

function ImpactEcosystem() {
  return <div className="relative grid gap-5 lg:min-h-[48rem] lg:grid-cols-[1fr_1.25fr_1fr] lg:grid-rows-[1fr_1.35fr_1fr] lg:items-center lg:gap-8"><NetworkPaths/><ReachCore/><CommunityNode/><AudienceNode/><ConversionNode/><PurchaseNode/></div>;
}

export function PerformanceHighlights() {
  const openingRef=useRef<HTMLDivElement>(null);
  const reduceMotion=useReducedMotion();
  const {scrollYProgress}=useScroll({target:openingRef,offset:["start end","end start"]});
  const backgroundX=useTransform(scrollYProgress,[0,1],[35,-45]);
  return <section id="performance-highlights" aria-labelledby="performance-heading" className="chapter-handoff chapter-handoff-contrast relative overflow-hidden bg-background">
    <div ref={openingRef} className="relative min-h-[56vh] overflow-hidden bg-accent text-foreground"><motion.span className="pointer-events-none absolute left-[-.04em] top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[clamp(9rem,25vw,24rem)] font-[850] leading-none tracking-[-.1em] text-foreground/[.09]" style={reduceMotion?undefined:{x:backgroundX}} aria-hidden="true">IMPACT</motion.span><div className="site-container relative flex min-h-[56vh] flex-col justify-between py-[clamp(3rem,6vw,5rem)]"><MotionReveal><Eyebrow>Career Impact / Selected Results</Eyebrow></MotionReveal><div className="grid items-end gap-7 lg:grid-cols-12"><MotionReveal delay={.06} className="lg:col-span-9"><h2 id="performance-heading" className="font-display text-[clamp(3rem,13vw,12rem)] font-[850] leading-[.72] tracking-[-.09em]">Performance<br/>Highlights<span className="text-background">.</span></h2></MotionReveal><MotionReveal delay={.14} className="lg:col-span-3 lg:pb-2"><p className="max-w-sm border-t border-foreground/40 pt-5 font-semibold leading-relaxed">Five verified outcomes, connected across reach, community, audience, conversion and commerce.</p></MotionReveal></div></div></div>

    <Section className="relative overflow-hidden bg-[#151614] text-on-dark !py-[clamp(4rem,8vw,8rem)]"><div className="pointer-events-none absolute inset-0 opacity-[.06]" aria-hidden="true" style={{backgroundImage:"linear-gradient(rgba(248,245,239,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(248,245,239,.3) 1px,transparent 1px)",backgroundSize:"5rem 5rem"}}/><div className="relative mb-8 flex items-end justify-between gap-5 border-b border-on-dark/20 pb-4"><MotionReveal><Eyebrow className="text-accent">Impact ecosystem / 05 verified outcomes</Eyebrow></MotionReveal><span className="hidden text-eyebrow text-on-dark/40 sm:block">Separate datasets / Connected career story</span></div><div className="relative"><ImpactEcosystem/></div>
      <div className="relative mt-[clamp(3rem,6vw,6rem)] grid gap-7 border-t border-on-dark/20 pt-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12 lg:items-end"><MotionReveal className="lg:col-span-3"><Eyebrow className="text-accent">How impact compounds</Eyebrow><motion.div className="mt-4 h-1 max-w-36 bg-accent" initial={reduceMotion?false:{width:0}} whileInView={{width:"100%"}} viewport={viewport} transition={{duration:.7,ease}}/></MotionReveal><MotionReveal delay={.1} className="lg:col-span-7 lg:col-start-5"><p className="font-display text-[clamp(1.7rem,3.2vw,3.5rem)] font-[800] leading-[1.02] tracking-[-.05em]">Creativity builds attention. Community creates trust. Data-led decisions turn both into measurable growth<span className="text-accent">.</span></p><div className="mt-7 flex items-center gap-4 text-eyebrow text-on-dark/45"><span className="h-px flex-1 bg-on-dark/20"/><span>Ready for the next challenge.</span></div></MotionReveal></div>
    </Section>
  </section>;
}
