"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Section } from "@/components/layout/section";
import { CountUp } from "@/components/motion/count-up";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const viewport = { once: true, amount: 0.3 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

type NumberProps = { end: number; prefix?: string; suffix?: string; decimals?: number };
function Number({ end, prefix, suffix, decimals }: NumberProps) {
  return <CountUp end={end} prefix={prefix} suffix={suffix} decimals={decimals} separator="," className="tabular-nums" />;
}

function FlowArrow() {
  const reduceMotion = useReducedMotion();
  return <motion.span className="grid h-10 place-items-center text-2xl text-accent md:h-auto md:w-12 md:-rotate-90" initial={reduceMotion ? false : { opacity: 0, y: -8 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} aria-hidden="true">↓</motion.span>;
}

function DeliveryMap() {
  const reduceMotion = useReducedMotion();
  return <motion.div className="relative overflow-hidden rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-5 sm:p-8" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport}>
    <div className="relative grid items-center gap-4 xl:grid-cols-[1fr_auto_1.35fr_auto_1.15fr]">
      <DeliveryNode eyebrow="Input" label="Spend" value={<Number end={2885.34} prefix="₹" decimals={2} />} icon="₹" />
      <FlowArrow />
      <DeliveryNode eyebrow="Delivery" label="Impressions" value={<Number end={1457328} />} icon="•••" particles />
      <FlowArrow />
      <DeliveryNode eyebrow="Audience" label="People reached" value={<Number end={989950} />} icon="◎" />
    </div>
    <div className="mt-6 grid gap-5 border-t border-on-dark/15 pt-6 sm:grid-cols-[1fr_auto] sm:items-center">
      <div className="flex items-center gap-4"><motion.span className="size-3 rounded-full bg-accent" whileInView={reduceMotion ? undefined : { scale: [1, 1.55, 1], opacity: [1, .55, 1] }} viewport={viewport} transition={{ repeat: 1, duration: .8 }} /><div><span className="text-eyebrow text-accent">Top performer</span><p className="mt-1 font-display text-xl font-bold">elder scroll Sales Ad</p></div></div>
      <EfficiencyDial value={<Number end={1.98} prefix="₹" decimals={2} />} label="CPM" />
    </div>
    <p className="mt-5 text-xs text-on-dark/35">The path connects confirmed campaign totals; decorative particles do not represent individual impressions.</p>
  </motion.div>;
}

function DeliveryNode({ eyebrow, label, value, icon, particles = false }: { eyebrow: string; label: string; value: React.ReactNode; icon: string; particles?: boolean }) {
  return <div className="relative min-w-0 rounded-2xl border border-on-dark/15 bg-[#151614] p-5">
    <div className="mb-7 flex items-center justify-between"><span className="text-eyebrow text-on-dark/40">{eyebrow}</span><span className="font-display text-2xl font-bold text-accent">{icon}</span></div>
    {particles && <div className="absolute right-5 top-14 grid grid-cols-5 gap-1 opacity-45" aria-hidden="true">{Array.from({length:15}).map((_,i)=><motion.i key={i} className="size-1 rounded-full bg-accent" initial={{opacity:.1}} whileInView={{opacity:1}} viewport={viewport} transition={{delay:i*.025}} />)}</div>}
    <strong className="block break-words font-display text-[clamp(2rem,3.6vw,4rem)] font-[850] leading-[.86] tracking-[-.06em]">{value}</strong><p className="mt-3 text-sm font-bold text-on-dark/50">{label}</p>
  </div>;
}

function EfficiencyDial({ value, label }: { value: React.ReactNode; label: string }) {
  const reduceMotion = useReducedMotion();
  return <div className="flex items-center gap-3"><svg className="size-14 -rotate-90" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25" fill="none" stroke="rgba(248,245,239,.12)" strokeWidth="6"/><motion.circle cx="32" cy="32" r="25" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeDasharray="157" initial={reduceMotion ? false : {strokeDashoffset:157}} whileInView={{strokeDashoffset:42}} viewport={viewport} transition={{duration:.9,ease}}/></svg><div><strong className="block font-display text-2xl font-[850]">{value}</strong><span className="text-eyebrow text-on-dark/40">{label} efficiency</span></div></div>;
}

const funnel = [
  { label: "Spend", value: <Number end={8257.01} prefix="₹" decimals={2} />, width: "100%" },
  { label: "Impressions", value: <Number end={83732} />, width: "86%" },
  { label: "Reach", value: <Number end={31418} />, width: "70%" },
];

function ConversionFunnel() {
  const reduceMotion = useReducedMotion();
  return <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_19rem] lg:items-stretch">
    <div className="space-y-3">{funnel.map((stage,index)=><motion.div key={stage.label} className="mx-auto flex min-h-28 items-center justify-between gap-4 rounded-2xl border border-on-dark/20 bg-on-dark/[0.045] px-5 sm:px-8" style={{maxWidth:stage.width}} initial={reduceMotion ? false : {opacity:0,scaleX:.75}} whileInView={{opacity:1,scaleX:1}} viewport={viewport} transition={{delay:index*.12,duration:.7,ease}}><div><span className="text-eyebrow text-accent">0{index+1}</span><p className="mt-1 text-sm font-bold text-on-dark/50">{stage.label}</p></div><strong className="break-words text-right font-display text-[clamp(2rem,5vw,4.5rem)] font-[850] leading-none tracking-[-.06em]">{stage.value}</strong></motion.div>)}
      <motion.div className="mx-auto grid min-h-40 max-w-[58%] place-items-center rounded-[2rem] border-2 border-accent bg-accent/10 text-center shadow-[0_0_3rem_rgba(255,90,31,.13)]" initial={reduceMotion ? false : {opacity:0,scale:.75}} whileInView={{opacity:1,scale:1}} viewport={viewport} transition={{delay:.38,duration:.65,ease}}><div><motion.span className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-accent text-2xl text-foreground" initial={{rotate:-20}} whileInView={{rotate:0}} viewport={viewport}>✓</motion.span><strong className="block font-display text-6xl font-[850] text-accent"><Number end={95}/></strong><span className="font-display font-bold">Website purchases</span></div></motion.div>
    </div>
    <motion.aside className="grid place-items-center rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-7 text-center" initial={reduceMotion ? false : {opacity:0,x:18}} whileInView={{opacity:1,x:0}} viewport={viewport} transition={{delay:.45}}><div><EfficiencyDial value={<Number end={86.92} prefix="₹" decimals={2}/>} label="Avg. cost / purchase"/><div className="my-6 flex items-center justify-center gap-3 text-eyebrow text-on-dark/40"><span>95 purchases</span><span>↓</span><span>confirmed cost</span></div><p className="text-sm leading-relaxed text-on-dark/50">Efficiency connected directly to the confirmed purchase outcome.</p></div></motion.aside>
  </div>;
}

function AdditionalEvidence() {
  const reduceMotion = useReducedMotion();
  return <div className="rounded-[2rem] border border-on-dark/20 bg-on-dark/[0.045] p-6 sm:p-8">
    <div className="space-y-7"><EvidenceBar label="Impressions" value={<Number end={888639}/>} width="100%" delay={0}/><EvidenceBar label="Reach" value={<Number end={530157}/>} width="60%" delay={.12}/></div>
    <motion.div className="mt-8 grid gap-4 border-t border-on-dark/15 pt-6 sm:grid-cols-2" initial={reduceMotion ? false : {opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={viewport}><div><span className="text-eyebrow text-on-dark/40">Spend</span><strong className="mt-2 block font-display text-3xl font-[850]"><Number end={3062.68} prefix="₹" decimals={2}/></strong></div><div><span className="text-eyebrow text-on-dark/40">CPM</span><strong className="mt-2 block font-display text-3xl font-[850] text-accent"><Number end={3.45} prefix="₹" decimals={2}/></strong></div></motion.div>
  </div>;
}

function EvidenceBar({label,value,width,delay}:{label:string;value:React.ReactNode;width:string;delay:number}) { const reduceMotion=useReducedMotion(); return <div><div className="mb-3 flex items-end justify-between gap-4"><span className="text-eyebrow text-on-dark/40">{label}</span><strong className="font-display text-xl font-bold sm:text-2xl">{value}</strong></div><div className="h-3 overflow-hidden rounded-full bg-on-dark/10"><motion.div className="h-full rounded-full bg-accent" initial={reduceMotion?false:{width:0}} whileInView={{width}} viewport={viewport} transition={{duration:.85,delay,ease}}/></div></div> }

export function MetaAds() {
  const reduceMotion = useReducedMotion();
  return <section id="meta-ads" aria-labelledby="meta-ads-heading" className="chapter-handoff relative overflow-hidden bg-[#151614] text-on-dark">
    <div className="pointer-events-none absolute inset-0 opacity-[0.055]" aria-hidden="true" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)",backgroundSize:"4.5rem 4.5rem"}}/>
    <Section className="relative min-h-[78vh] border-b border-on-dark/15" containerClassName="min-h-[inherit] flex items-end"><div className="w-full py-8"><MotionReveal><Eyebrow className="mb-7 text-accent">Performance Marketing / Meta Ads</Eyebrow></MotionReveal><div className="grid items-end gap-10 lg:grid-cols-12"><MotionReveal delay={.06} className="lg:col-span-8"><h2 id="meta-ads-heading" className="font-display text-[clamp(3.25rem,11vw,10.5rem)] font-[850] leading-[.76] tracking-[-.085em]">Meta Ads<span className="text-accent">.</span><br/>Performance<br className="sm:hidden"/> that converts<span className="text-accent">.</span></h2></MotionReveal><MotionReveal delay={.15} className="lg:col-span-4 lg:pb-3"><p className="max-w-md border-l border-accent pl-6 text-body text-on-dark/60">Campaign optimization focused on efficient acquisition, measurable conversion actions, and clear performance analysis.</p></MotionReveal></div></div></Section>

    <Section className="relative border-b border-on-dark/15 py-[clamp(4rem,8vw,8rem)]"><div className="grid gap-10 lg:grid-cols-12"><MotionReveal className="lg:col-span-4"><Eyebrow className="mb-5 text-accent">01 / Campaign overview</Eyebrow><h3 className="font-display text-[clamp(3rem,6vw,6rem)] font-[850] leading-[.84] tracking-[-.065em]">Scale,<br/>made legible<span className="text-accent">.</span></h3><p className="mt-6 max-w-sm text-on-dark/55">Spend enters a delivery system, creates impressions, and resolves into confirmed audience reach.</p></MotionReveal><div className="lg:col-span-8"><DeliveryMap/></div></div></Section>

    <Section className="relative border-b border-on-dark/15 py-[clamp(4rem,8vw,8rem)]"><MotionReveal className="grid gap-8 lg:grid-cols-12 lg:items-end"><div className="lg:col-span-5"><Eyebrow className="mb-5 text-accent">02 / Conversion performance</Eyebrow><h3 className="font-display text-[clamp(3rem,6vw,6rem)] font-[850] leading-[.84] tracking-[-.065em]">From delivery<br/>to action<span className="text-accent">.</span></h3></div><p className="max-w-xl text-body text-on-dark/55 lg:col-span-5 lg:col-start-8">One confirmed campaign narrows from investment and delivery to audience reach, then a verified purchase outcome.</p></MotionReveal><ConversionFunnel/></Section>

    <Section className="relative border-b border-on-dark/15 py-[clamp(4rem,7.5vw,6.5rem)]"><div className="grid gap-9 lg:grid-cols-12"><MotionReveal className="lg:col-span-4"><Eyebrow className="mb-5 text-accent">03 / Separate evidence</Eyebrow><h3 className="font-display text-[clamp(2.75rem,5vw,5rem)] font-[850] leading-[.85] tracking-[-.06em]">Additional campaign performance<span className="text-accent">.</span></h3><p className="mt-6 max-w-sm text-on-dark/50">A separate approved dataset, intentionally kept independent from the purchase campaign.</p></MotionReveal><div className="lg:col-span-7 lg:col-start-6"><AdditionalEvidence/></div></div></Section>

    <div className="relative bg-accent text-foreground"><div className="site-container py-[clamp(3.5rem,7vw,6rem)]"><div className="grid gap-8 lg:grid-cols-12 lg:items-center"><div className="lg:col-span-3"><Eyebrow>Verified conversion path</Eyebrow><p className="mt-3 max-w-xs text-sm text-foreground/65">Confirmed purchase efficiency, measured at the conversion level.</p></div><div className="lg:col-span-9"><div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"><ClosingStage label="Ad delivery"/><ClosingArrow/><ClosingStage label="Qualified reach"/><ClosingArrow/><motion.div className="rounded-2xl bg-foreground p-5 text-on-dark" initial={reduceMotion?false:{opacity:0,scale:.85}} whileInView={{opacity:1,scale:1}} viewport={viewport}><strong className="font-display text-4xl font-[850] text-accent"><Number end={95}/></strong><span className="ml-2 font-bold">Purchases</span><div className="mt-2 text-sm text-on-dark/55"><Number end={86.92} prefix="₹" decimals={2}/> avg. cost / purchase</div></motion.div></div></div></div></div></div>
    <div className="site-container relative flex items-center gap-4 py-8 text-eyebrow text-on-dark/40"><span>Next chapter</span><span className="h-px flex-1 bg-on-dark/15"/><span className="text-on-dark/70">Search intent → Google Ads</span></div>
  </section>;
}

function ClosingStage({label}:{label:string}) { return <motion.div className="flex-1 rounded-2xl border border-foreground/35 px-5 py-4 font-display font-bold" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={viewport}>{label}</motion.div> }
function ClosingArrow() { return <motion.span className="self-center text-2xl" initial={{opacity:0,x:-8}} whileInView={{opacity:1,x:0}} viewport={viewport}>→</motion.span> }
