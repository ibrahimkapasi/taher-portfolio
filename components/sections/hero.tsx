import { ArrowDown } from "lucide-react";

import { Container } from "@/components/layout/container";
import { HeroTitle, ScrollCue } from "@/components/motion/hero-motion";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { HeroVisual } from "@/components/sections/hero-visual";

const expertise = [
  "Meta Ads",
  "Google Ads",
  "Social Media",
  "Influencer Marketing",
  "Website Management",
  "SEO",
  "E-commerce",
  "Analytics",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-svh overflow-hidden pb-7 pt-28 max-sm:min-h-0 max-sm:pt-24 sm:pt-32 lg:flex lg:min-h-[min(58rem,100svh)] lg:items-center lg:pb-8 lg:pt-28"
      aria-labelledby="hero-title"
    >
      <Container className="relative flex min-h-[calc(100svh-8.75rem)] flex-col max-sm:min-h-0 lg:min-h-0">
        <div className="relative flex-1 lg:min-h-[41rem]">
          <MotionReveal type="fade-in" className="relative z-30 flex items-center gap-3 lg:absolute lg:left-0 lg:top-[3%]">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <p className="min-w-0 max-w-[calc(100%-3.25rem)] font-display text-[0.625rem] font-bold uppercase leading-relaxed tracking-[0.08em] text-foreground sm:text-xs sm:tracking-[0.14em]">Digital Marketing Director · McubeGames</p>
          </MotionReveal>

          <div className="pointer-events-none relative z-30 mt-7 lg:absolute lg:left-0 lg:top-[15%] lg:mt-0 lg:w-[54%]">
            <HeroTitle />
          </div>

          <div className="relative z-20 -mt-2 min-h-[31rem] max-sm:mt-3 max-sm:aspect-[4/5] max-sm:min-h-0 sm:-mt-8 sm:min-h-[40rem] lg:absolute lg:inset-y-0 lg:left-[51%] lg:right-[1%] lg:mt-0 lg:min-h-0">
            <HeroVisual />
          </div>

          <MotionReveal
            delay={0.45}
            className="relative z-30 -mt-3 flex items-end gap-3 max-sm:mt-3 sm:absolute sm:bottom-[3%] sm:left-0 sm:mt-0 lg:bottom-[4%]"
          >
            <strong className="font-display text-[clamp(4.5rem,8vw,7.5rem)] font-[850] leading-[0.7] tracking-[-0.08em] text-accent max-sm:text-[clamp(3.75rem,18vw,4.5rem)]">
              03+
            </strong>
            <span className="mb-0.5 max-w-32 text-xs font-bold uppercase leading-relaxed tracking-[0.1em] sm:mb-1">
              Years in performance marketing
            </span>
          </MotionReveal>
        </div>

        <div className="relative z-30 mt-7 flex items-end justify-between border-t border-border pt-4 lg:mt-0">
          <MotionReveal delay={0.5} className="flex max-w-3xl flex-wrap gap-x-4 gap-y-2">
            {expertise.map((item) => (
              <span key={item} className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                {item}
              </span>
            ))}
          </MotionReveal>

          <ScrollCue>
            <a
              href="#work"
              className="group ml-6 hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] sm:flex"
            >
              Scroll
              <span className="grid size-9 place-items-center rounded-full border border-foreground transition-colors group-hover:border-accent group-hover:bg-accent">
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </span>
            </a>
          </ScrollCue>
        </div>
      </Container>
    </section>
  );
}
