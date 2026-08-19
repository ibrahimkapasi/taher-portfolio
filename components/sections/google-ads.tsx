"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const viewport = { once: true, amount: 0.3 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

type NumberProps = { end: number; prefix?: string; suffix?: string; decimals?: number };
function Number({ end, prefix, suffix, decimals }: NumberProps) {
  return <span className="tabular-nums">{prefix}{end.toLocaleString("en-IN", { minimumFractionDigits: decimals ?? 0, maximumFractionDigits: decimals ?? 0 })}{suffix}</span>;
}

function SearchIcon() {
  return <span className="relative block size-4 rounded-full border-2 border-current before:absolute before:-bottom-1.5 before:-right-1 before:h-2 before:w-0.5 before:-rotate-45 before:bg-current" aria-hidden="true" />;
}

function IntentConnector() {
  const reduceMotion = useReducedMotion();
  return <div className="relative grid h-10 place-items-center md:h-auto md:w-10"><motion.span className="h-full w-px bg-accent md:h-px md:w-full" initial={reduceMotion ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={viewport} transition={{ duration: .45, ease }} /><span className="absolute bottom-0 rotate-90 text-accent md:bottom-auto md:right-0 md:rotate-0">›</span></div>;
}

function SearchIntentFlow() {
  const reduceMotion = useReducedMotion();
  const stages = [
    { label: "High Intent", detail: "Search signal", graphic: <SearchIcon /> },
    { label: "Relevant Ad", detail: "Optimized copy", graphic: <span className="text-xs font-bold">AD</span> },
    { label: "Click", detail: "Measurable traffic", graphic: <motion.span className="size-3 rounded-full bg-accent" whileInView={reduceMotion ? undefined : { scale: [1, 1.55, 1] }} viewport={viewport} transition={{ repeat: 1, duration: .8 }} /> },
    { label: "Landing Page", detail: "Relevant destination", graphic: <span className="grid grid-cols-2 gap-0.5">{Array.from({length:4}).map((_,i)=><i key={i} className="size-2 bg-current" />)}</span> },
  ];
  return <div className="rounded-[2rem] border border-border bg-surface p-5 shadow-[0_1.5rem_4rem_rgba(23,23,21,.06)] sm:p-8">
    <div className="mb-7 flex items-center gap-3 rounded-full border border-foreground/20 bg-background px-5 py-3"><SearchIcon/><motion.span className="font-display font-bold text-muted" initial={reduceMotion?false:{opacity:0,x:-8}} whileInView={{opacity:1,x:0}} viewport={viewport}>High-intent search</motion.span><motion.i className="ml-auto h-2 w-2 rounded-full bg-accent" initial={reduceMotion?false:{opacity:.25}} whileInView={{opacity:1}} viewport={viewport} transition={{duration:.45}}/></div>
    <div className="grid items-stretch md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">{stages.map((stage,index)=><div key={stage.label} className="contents"><motion.div className="rounded-2xl border border-border bg-background p-5" initial={reduceMotion?false:{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={viewport} transition={{delay:index*.1}}><div className="mb-7 grid size-10 place-items-center rounded-full bg-foreground text-background">{stage.graphic}</div><strong className="font-display text-xl font-bold">{stage.label}</strong><p className="mt-1 text-sm text-muted">{stage.detail}</p></motion.div>{index<stages.length-1&&<IntentConnector/>}</div>)}</div>
    <p className="mt-5 text-xs text-muted">Generic intent stages; no keywords or search-interface data are fabricated.</p>
  </div>;
}

function MetadataStrip() {
  return <div className="mt-7 flex flex-col border-y border-border sm:flex-row">{[["Campaign","Search Campaign"],["Market","India"],["Timeline","Nov 10, 2025 – Dec 19, 2025"]].map(([label,value],index)=><div key={label} className={`flex-1 py-3.5 sm:px-5 ${index ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}><span className="text-eyebrow text-muted">{label}</span><strong className="mt-1 block text-sm">{value}</strong></div>)}</div>;
}

function CTRRing() {
  const reduceMotion = useReducedMotion();
  return <div className="relative grid size-40 shrink-0 place-items-center"><svg className="absolute inset-0 -rotate-90" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="64" fill="none" stroke="var(--border)" strokeWidth="10"/><motion.circle cx="80" cy="80" r="64" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" pathLength="1" strokeDasharray="1" initial={reduceMotion?false:{strokeDashoffset:1}} whileInView={{strokeDashoffset:0}} viewport={viewport} transition={{duration:.9,ease}}/></svg><div className="text-center"><strong className="font-display text-4xl font-[850] tracking-[-.06em]"><Number end={4.96} suffix="%" decimals={2}/></strong><span className="block text-eyebrow text-muted">CTR</span></div></div>;
}

function CampaignRelationship() {
  const reduceMotion = useReducedMotion();
  return <div className="grid gap-4 rounded-[2rem] border border-foreground/20 p-5 sm:p-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
    <motion.div initial={reduceMotion?false:{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={viewport}><span className="text-eyebrow text-muted">Attention delivered</span><strong className="mt-3 block font-display text-[clamp(3.5rem,7vw,7rem)] font-[850] leading-none tracking-[-.07em]"><Number end={286} suffix="K"/></strong><p className="font-display text-lg font-bold">Impressions</p><div className="mt-6 flex gap-1" aria-hidden="true">{Array.from({length:16}).map((_,i)=><motion.i key={i} className="h-2 flex-1 bg-foreground" initial={{opacity:.12}} whileInView={{opacity:i<13?1:.15}} viewport={viewport} transition={{delay:i*.025}}/>)}</div></motion.div>
    <div className="flex flex-col items-center gap-2 py-2"><CTRRing/><span className="text-2xl text-accent">→</span></div>
    <motion.div initial={reduceMotion?false:{opacity:0,x:16}} whileInView={{opacity:1,x:0}} viewport={viewport}><span className="text-eyebrow text-muted">Traffic earned</span><strong className="mt-3 block font-display text-[clamp(3.5rem,7vw,7rem)] font-[850] leading-none tracking-[-.07em] text-accent"><Number end={14.2} suffix="K" decimals={1}/></strong><p className="font-display text-lg font-bold">Clicks</p><div className="mt-6 inline-flex items-center gap-3 rounded-full bg-foreground px-4 py-2 text-background"><span className="text-eyebrow text-background/55">Spend context</span><strong><Number end={5.33} prefix="₹" suffix="K" decimals={2}/></strong></div></motion.div>
  </div>;
}

function JourneyArrow() { const reduceMotion=useReducedMotion(); return <motion.span className="grid h-9 place-items-center text-2xl text-accent lg:h-auto lg:w-10" initial={reduceMotion?false:{opacity:0,y:-8}} whileInView={{opacity:1,y:0}} viewport={viewport}>↓</motion.span>; }

function JourneyNode({label,value,accent=false}:{label:string;value:React.ReactNode;accent?:boolean}) {
  return <motion.div className={`flex min-h-44 flex-col justify-between rounded-2xl border border-t-2 p-5 ${accent?"border-accent bg-accent text-foreground":"border-border border-t-accent bg-background"}`} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={viewport}><span className={`text-eyebrow ${accent?"text-foreground/55":"text-muted"}`}>{label}</span><strong className="mt-5 block font-display text-[clamp(2.25rem,3.4vw,3.75rem)] font-[850] leading-none tracking-[-.055em]">{value}</strong></motion.div>;
}

function LocalActions() {
  const reduceMotion=useReducedMotion();
  return <motion.div className="relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-border border-t-2 border-t-accent bg-background p-5" initial={reduceMotion?false:{opacity:0,scale:.92}} whileInView={{opacity:1,scale:1}} viewport={viewport}><div className="absolute right-5 top-5 grid grid-cols-5 gap-1.5 opacity-30" aria-hidden="true">{Array.from({length:20}).map((_,i)=><motion.i key={i} className="size-1.5 rounded-full bg-accent" initial={{scale:0}} whileInView={{scale:1}} viewport={viewport} transition={{delay:i*.025}}/>)}</div><span className="grid size-10 place-items-center rounded-full bg-accent text-xl text-foreground">⌖</span><div className="mt-5"><strong className="block font-display text-[clamp(2.25rem,3.4vw,3.75rem)] font-[850] tracking-[-.055em]"><Number end={16} suffix="K"/></strong><p className="font-display text-base font-bold">Local Actions</p><span className="mt-1.5 block text-xs text-muted">Abstract local-intent field / no cities implied</span></div></motion.div>;
}

function CallNode() {
  const reduceMotion=useReducedMotion();
  return <JourneyNode label="Calls" value={<span className="flex items-center gap-3"><motion.i className="grid size-11 place-items-center rounded-full border border-foreground text-xl not-italic" whileInView={reduceMotion?undefined:{boxShadow:["0 0 0 0 rgba(255,90,31,.35)","0 0 0 10px rgba(255,90,31,0)"]}} viewport={viewport} transition={{repeat:1,duration:.8}}>☎</motion.i><Number end={471}/></span>}/>;
}

function ConversionNode() {
  return <motion.div className="flex min-h-44 flex-col justify-between rounded-2xl border-t-2 border-t-accent bg-foreground p-5 text-on-dark" initial={{opacity:0,clipPath:"inset(0 100% 0 0)"}} whileInView={{opacity:1,clipPath:"inset(0 0% 0 0)"}} viewport={viewport} transition={{duration:.7,ease}}><motion.span className="grid size-10 place-items-center rounded-full bg-accent text-xl text-foreground" initial={{rotate:-25,scale:.7}} whileInView={{rotate:0,scale:1}} viewport={viewport}>✓</motion.span><div className="mt-5"><strong className="block font-display text-[clamp(2.25rem,3.4vw,3.75rem)] font-[850] tracking-[-.055em] text-accent"><Number end={4.17} suffix="K" decimals={2}/></strong><p className="font-display text-base font-bold">Conversions</p></div></motion.div>;
}

function ActionJourney() {
  return <div><div className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)_3rem_minmax(0,1fr)]"><JourneyNode label="Impressions" value={<Number end={1.93} suffix="M" decimals={2}/>}/><JourneyArrow/><JourneyNode label="Clicks" value={<Number end={39.5} suffix="K" decimals={1}/>}/><JourneyArrow/><LocalActions/></div><div className="grid gap-4 pt-4 lg:grid-cols-3"><div className="hidden lg:block" aria-hidden="true"/><CallNode/><ConversionNode/></div><div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5"><span className="text-sm text-muted">Separate search-performance dataset; no relationship to the dated campaign is asserted.</span><strong className="rounded-full border border-foreground/20 px-4 py-2"><span className="mr-2 text-eyebrow text-muted">Spend</span><Number end={20208.26} prefix="₹" decimals={2}/></strong></div></div>;
}

function WebRing() {
  const reduceMotion=useReducedMotion();
  return <div className="relative grid size-52 place-items-center"><svg className="absolute inset-0 -rotate-90" viewBox="0 0 208 208" aria-hidden="true"><circle cx="104" cy="104" r="86" fill="none" stroke="var(--border)" strokeWidth="12"/><motion.circle cx="104" cy="104" r="86" fill="none" stroke="var(--accent)" strokeWidth="12" pathLength="1" strokeDasharray="1" initial={reduceMotion?false:{strokeDashoffset:1}} whileInView={{strokeDashoffset:0}} viewport={viewport} transition={{duration:1,ease}}/></svg><div className="text-center"><strong className="block font-display text-5xl font-[850]"><Number end={100} suffix="%"/></strong><span className="text-eyebrow text-muted">Web<br/>Key events</span></div></div>;
}

function AudienceComposition() {
  const reduceMotion=useReducedMotion();
  return <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div className="relative mx-auto flex min-h-80 w-full max-w-[38rem] items-center justify-center" aria-label="Audience composition: 727K new users and 28K returning users"><motion.div className="grid aspect-square w-[72%] place-items-center rounded-full border border-foreground/15 bg-foreground text-center text-on-dark" initial={reduceMotion?false:{scale:.65,opacity:0}} whileInView={{scale:1,opacity:1}} viewport={viewport} transition={{duration:.8,ease}}><div><strong className="font-display text-[clamp(4rem,9vw,8rem)] font-[850] leading-none tracking-[-.07em]"><Number end={727} suffix="K"/></strong><span className="block font-display font-bold">New Users</span></div></motion.div><motion.div className="absolute bottom-[4%] right-[3%] grid aspect-square w-[27%] place-items-center rounded-full border-4 border-[#fbfaf7] bg-accent text-center" initial={reduceMotion?false:{scale:0}} whileInView={{scale:1}} viewport={viewport} transition={{delay:.35,type:"spring"}}><div><strong className="font-display text-[clamp(2rem,5vw,4rem)] font-[850] leading-none"><Number end={28} suffix="K"/></strong><span className="block text-xs font-bold">Returning</span></div></motion.div></div><WebRing/></div>;
}

export function GoogleAds() {
  return <section id="google-ads" aria-labelledby="google-ads-heading" className="chapter-handoff relative overflow-hidden bg-background text-foreground">
    <Section className="relative border-b border-border !py-[clamp(4rem,8vw,8rem)] md:min-h-[62vh]" containerClassName="flex items-end md:min-h-[inherit]"><div className="w-full py-1 sm:py-4"><MotionReveal><Eyebrow className="mb-5 text-accent">Paid Search / Google Ads</Eyebrow></MotionReveal><div className="grid items-end gap-6 sm:gap-7 lg:grid-cols-12"><MotionReveal delay={.06} className="lg:col-span-8"><h2 id="google-ads-heading" className="font-display text-[clamp(2.85rem,11vw,10.5rem)] font-[850] leading-[.78] tracking-[-.075em] sm:leading-[.76] sm:tracking-[-.085em]">Google Ads<span className="text-accent">.</span><br/>Intent into action<span className="text-accent">.</span></h2></MotionReveal><MotionReveal delay={.14} className="lg:col-span-4 lg:pb-3"><p className="max-w-md text-body text-muted">Search work built around high-intent traffic, relevant landing pages, measurable clicks, and conversion-focused optimization.</p></MotionReveal></div></div></Section>

    <Section className="relative border-b border-border !py-[clamp(4rem,7.5vw,7.5rem)]"><div className="grid gap-10 lg:grid-cols-12"><MotionReveal className="lg:col-span-4"><Eyebrow className="mb-5 text-accent">01 / Search intent</Eyebrow><h3 className="font-display text-[clamp(3rem,6vw,6rem)] font-[850] leading-[.84] tracking-[-.065em]">Built around<br/>the query<span className="text-accent">.</span></h3><p className="mt-6 max-w-sm text-muted">High-intent keywords, optimized ad copy, and relevant landing pages shaped one connected search journey.</p><MetadataStrip/></MotionReveal><div className="lg:col-span-8"><SearchIntentFlow/></div></div><div className="pt-[clamp(4rem,7vw,6rem)]"><MotionReveal className="mb-8 grid gap-5 lg:grid-cols-12 lg:items-end"><div className="lg:col-span-6"><Eyebrow className="mb-4 text-accent">Core campaign results</Eyebrow><h3 className="font-display text-[clamp(2.75rem,5vw,5rem)] font-[850] leading-[.86] tracking-[-.06em]">Visibility met<br/>quality traffic<span className="text-accent">.</span></h3></div><p className="max-w-xl text-body text-muted lg:col-span-4 lg:col-start-9">The dated campaign connects delivered attention to measurable click activity, with CTR between the two outcomes.</p></MotionReveal><CampaignRelationship/></div></Section>

    <Section className="relative border-b border-border bg-surface !pb-[clamp(2.5rem,4vw,4rem)] !pt-[clamp(4rem,7.5vw,7.5rem)]"><MotionReveal className="grid gap-6 lg:grid-cols-12"><div className="lg:col-span-7"><Eyebrow className="mb-4 text-accent">02 / Separate evidence</Eyebrow><h3 className="font-display text-[clamp(2.75rem,5vw,5rem)] font-[850] leading-[.86] tracking-[-.06em]">Additional search<br/>performance<span className="text-accent">.</span></h3></div></MotionReveal><div className="mt-10"><ActionJourney/></div></Section>

    <Section className="relative border-b border-border bg-[#fbfaf7] !py-[clamp(4rem,7vw,7rem)]"><MotionReveal><Eyebrow className="mb-4 text-accent">03 / Analytics & audience</Eyebrow><div className="grid gap-6 lg:grid-cols-12 lg:items-end"><h3 className="font-display text-[clamp(2.75rem,5vw,5rem)] font-[850] leading-[.86] tracking-[-.06em] lg:col-span-6">Beyond the click<span className="text-accent">.</span></h3><div className="lg:col-span-5 lg:col-start-8"><span className="text-eyebrow text-accent">Broader digital audience context</span><p className="mt-3 text-body text-muted">Audience scale is shown independently and is not attributed solely to Google Ads.</p></div></div></MotionReveal><div className="mt-10"><AudienceComposition/></div></Section>

    <div className="bg-foreground text-on-dark"><div className="site-container grid gap-5 py-[clamp(3rem,5vw,4.5rem)] lg:grid-cols-12 lg:items-center"><Eyebrow className="text-accent lg:col-span-3">Search → measurable activity</Eyebrow><p className="font-display text-[clamp(1.8rem,3.5vw,3.75rem)] font-[800] leading-[.98] tracking-[-.05em] lg:col-span-8 lg:col-start-5">Intent became traffic and action; broader analytics show the surrounding digital audience at scale.</p></div></div>
    <div className="site-container flex items-center justify-end gap-4 py-6 text-eyebrow text-muted"><span className="h-px min-w-16 max-w-48 flex-1 bg-border"/><span className="text-foreground">Next / Performance at a glance</span></div>
  </section>;
}
