import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Camera, MessageCircle, Phone } from "lucide-react";

import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Eyebrow } from "@/components/ui/eyebrow";
import { contactActions, primaryContactAction } from "@/data/contact";

const secondaryActions = contactActions.filter((action) => action.label !== "WhatsApp");
const icons = { LinkedIn: BriefcaseBusiness, Instagram: Camera, Call: Phone } as const;

export function Contact() {
  return <section id="contact" aria-labelledby="contact-heading" className="chapter-handoff relative overflow-hidden bg-[#181917] text-on-dark">
    <span className="pointer-events-none absolute bottom-[-.18em] right-[-.05em] font-display text-[clamp(13rem,38vw,38rem)] font-[850] leading-none tracking-[-.11em] text-on-dark/[.035]" aria-hidden="true">NEXT</span>
    <Section className="relative min-h-[88vh] !py-[clamp(5rem,9vw,9rem)]" containerClassName="min-h-[inherit] flex flex-col justify-between">
      <MotionReveal><div className="flex items-center gap-4"><Eyebrow className="text-accent">Available for selected projects</Eyebrow><span className="h-px w-16 bg-accent" aria-hidden="true"/></div></MotionReveal>

      <div className="grid gap-10 py-[clamp(4rem,8vw,7rem)] xl:grid-cols-12 xl:items-end">
        <MotionReveal delay={.06} className="xl:col-span-8"><h2 id="contact-heading" className="font-display text-[clamp(3.6rem,11vw,10rem)] font-[850] leading-[.75] tracking-[-.09em]">Let&apos;s work<br/>together<span className="text-accent">.</span></h2></MotionReveal>
        <div className="xl:col-span-4 xl:pb-2">
          <MotionReveal delay={.14}><p className="max-w-md border-l border-accent pl-6 text-body text-on-dark/65">Available for performance marketing, paid advertising, social media, digital growth and brand campaigns.</p></MotionReveal>
          <MotionReveal delay={.2} className="mt-8">
            <a href={primaryContactAction.href} target="_blank" rel="noopener noreferrer" aria-label={primaryContactAction.accessibleLabel} className="group flex min-h-16 w-full items-center justify-between gap-3 rounded-full bg-accent px-4 py-3 font-display text-base font-[800] tracking-[-.025em] text-foreground transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-on-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-h-20 sm:gap-5 sm:px-8 sm:py-4 sm:text-xl">
              <span className="flex min-w-0 items-center gap-2.5 sm:gap-3"><MessageCircle className="size-5 shrink-0 sm:size-6" aria-hidden="true"/><span>Start a conversation</span></span><span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-on-dark transition-transform duration-300 group-hover:translate-x-1 sm:size-10"><ArrowRight className="size-5" aria-hidden="true"/></span>
            </a>
          </MotionReveal>
        </div>
      </div>

      <div className="border-t border-on-dark/20">
        <MotionStagger className="grid lg:grid-cols-3">
          {secondaryActions.map((action,index)=>{const Icon=icons[action.label as keyof typeof icons]; return <MotionStaggerItem key={action.label} className={`${index?"border-t border-on-dark/20 lg:border-l lg:border-t-0":""}`}><a href={action.href} target={action.external?"_blank":undefined} rel={action.external?"noopener noreferrer":undefined} aria-label={action.accessibleLabel} className="group flex min-h-28 items-center gap-4 py-6 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent lg:px-7 lg:py-8"><span className="grid size-12 shrink-0 place-items-center rounded-full border border-on-dark/25 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-foreground"><Icon className="size-5" aria-hidden="true"/></span><span className="min-w-0"><strong className="block font-display text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold tracking-[-.04em]">{action.label}</strong><span className="mt-1 block truncate text-sm text-on-dark/45 group-hover:text-on-dark/65">{action.detail}</span></span><ArrowUpRight className="ml-auto size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true"/></a></MotionStaggerItem>})}
        </MotionStagger>
      </div>
    </Section>
  </section>;
}
