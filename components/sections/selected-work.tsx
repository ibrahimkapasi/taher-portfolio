import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { SocialDevices } from "@/components/sections/social-devices";
import { SocialGrowthVisuals } from "@/components/sections/social-growth-visuals";
import { GamingCon } from "@/components/sections/gamingcon";
import { MetaAds } from "@/components/sections/meta-ads";
import { InfluencerMarketing } from "@/components/sections/influencer-marketing";
import { PerformanceHighlights } from "@/components/sections/performance-highlights";
import { Divider } from "@/components/ui/divider";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  {
    number: "01",
    title: "Strategic Content",
    copy: "Created engaging content around game launches, pre-orders, offers, reviews, memes, polls, and community interactions.",
  },
  {
    number: "02",
    title: "Community First",
    copy: "Built a gaming community through timely responses, engagement, and user-generated content.",
  },
  {
    number: "03",
    title: "Brand Growth",
    copy: "Strengthened McubeGames through trust, engagement, visibility, and consistent content.",
  },
];

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="chapter-handoff chapter-handoff-light relative">
      <Section className="relative overflow-hidden border-b border-border !py-[clamp(3.5rem,7vw,7rem)]">
        <span
          className="pointer-events-none absolute right-[1%] top-[46%] -translate-y-1/2 font-display text-[clamp(11rem,33vw,31rem)] font-[850] leading-none tracking-[-0.1em] text-accent/15"
          aria-hidden="true"
        >
          04
        </span>
        <span className="pointer-events-none absolute bottom-[14%] left-[var(--gutter)] top-[14%] w-1 bg-accent" aria-hidden="true" />
        <div className="relative min-h-[42vh] content-center py-4 lg:min-h-[46vh]">
          <MotionReveal type="fade-in" className="mb-4 flex items-center gap-4 pl-5 sm:pl-7">
            <Eyebrow>04 / Portfolio</Eyebrow>
            <span className="h-px max-w-40 flex-1 bg-foreground/30" aria-hidden="true" />
          </MotionReveal>
          <div className="editorial-grid items-end">
            <MotionReveal className="col-span-12 pl-5 sm:pl-7 lg:col-span-8">
              <SectionHeading
                id="work-heading"
                className="text-[clamp(4rem,12vw,10.5rem)] leading-[0.78]"
              >
                Selected<br />Work<span className="text-accent">.</span>
              </SectionHeading>
            </MotionReveal>
            <MotionReveal delay={0.15} className="col-span-10 mt-4 border-t border-foreground/35 pl-5 pt-4 sm:pl-7 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:pl-0">
              <p className="text-body max-w-sm text-muted">
                A closer look at the social media work behind McubeGames&apos; visibility,
                community and growth.
              </p>
              <div className="mt-4 flex items-center gap-3" aria-hidden="true"><span className="size-2 bg-accent" /><span className="h-px w-20 bg-accent" /></div>
            </MotionReveal>
          </div>
        </div>
      </Section>

      <Section className="relative overflow-hidden bg-surface-dark !py-[clamp(4.5rem,9vw,9rem)] text-on-dark" aria-labelledby="mcube-heading">
        <div className="grid gap-10 border-b border-on-dark/20 pb-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12 lg:items-end lg:gap-12">
          <MotionReveal className="lg:col-span-8">
            <Eyebrow className="mb-5 text-accent">Case Study 01 / Social Media</Eyebrow>
            <h2
              id="mcube-heading"
              className="font-display text-[clamp(2.5rem,12vw,3.5rem)] font-[850] leading-[0.84] tracking-[-0.065em] sm:text-[clamp(3.5rem,9vw,8.5rem)] sm:leading-[0.8] sm:tracking-[-0.075em] lg:whitespace-nowrap lg:text-[clamp(3.5rem,6.4vw,7.25rem)]"
            >
              Mcube<span className="text-accent">Games</span>
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="text-body text-on-dark/70">
              India&apos;s leading destination for gaming. Taher&apos;s role spans performance
              marketing, social media, content strategy and e-commerce-related growth.
            </p>
          </MotionReveal>
        </div>

        <div className="editorial-grid pt-[clamp(3rem,5.5vw,5.5rem)]">
          <div className="col-span-12 lg:col-span-5">
            <MotionReveal>
              <Eyebrow className="mb-4 text-accent">The objective</Eyebrow>
              <h3 className="font-display text-[clamp(2.75rem,13vw,7.5rem)] font-[850] leading-[0.86] tracking-[-0.06em] sm:leading-[0.82] sm:tracking-[-0.07em]">
                Social<br />Media<span className="text-accent">.</span>
              </h3>
              <p className="mt-5 max-w-lg text-body text-on-dark/65">
                End-to-end social media management through content strategy, editorial
                planning, community engagement, paid promotions and performance optimization
                to build brand visibility and growth.
              </p>
            </MotionReveal>

            <MotionStagger className="mt-7 flex flex-wrap gap-2.5">
              {["Content strategy", "Editorial planning", "Influencer management", "Community engagement", "Paid promotions", "Performance optimization"].map((item) => (
                <MotionStaggerItem key={item}>
                  <span className="inline-flex rounded-full border border-on-dark/25 px-4 py-2 text-xs font-bold text-on-dark/75">
                    {item}
                  </span>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </div>

          <div className="col-span-12 mt-6 lg:col-span-7 lg:mt-0">
            <SocialDevices />
          </div>
        </div>

        <div className="pt-[clamp(4.5rem,8.5vw,8.5rem)]">
          <MotionReveal className="mb-[clamp(2rem,4vw,3.5rem)] flex items-end justify-between gap-5">
            <h3 className="font-display text-[clamp(3rem,7vw,7rem)] font-[850] leading-none tracking-[-0.065em]">
              The results<span className="text-accent">.</span>
            </h3>
            <span className="hidden text-eyebrow text-on-dark/45 sm:block">Measured growth</span>
          </MotionReveal>

          <SocialGrowthVisuals />
        </div>

        <div className="pt-[clamp(4rem,7vw,7rem)]">
          <MotionReveal>
            <Eyebrow className="mb-4 text-accent">How the work moved</Eyebrow>
          </MotionReveal>
          <MotionStagger className="grid border-y border-on-dark/20 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <MotionStaggerItem
                key={pillar.title}
                className="grid gap-3 border-b border-on-dark/20 py-6 last:border-b-0 sm:grid-cols-12 sm:py-7 lg:block lg:border-b-0 lg:border-l lg:px-7 lg:py-7 lg:first:border-l-0"
              >
                <span className="font-display text-sm font-bold text-accent sm:col-span-1">{pillar.number}</span>
                <h3 className="font-display text-[clamp(1.8rem,3vw,3rem)] font-bold leading-none tracking-[-0.045em] sm:col-span-4 lg:mt-5">
                  {pillar.title}
                </h3>
                <p className="max-w-2xl text-base leading-relaxed text-on-dark/60 sm:col-span-6 sm:col-start-7 sm:text-lg lg:mt-4 lg:max-w-none lg:text-base">
                  {pillar.copy}
                </p>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </Section>
      <GamingCon />
      <MetaAds />
      <InfluencerMarketing />
      <PerformanceHighlights />
    </section>
  );
}
