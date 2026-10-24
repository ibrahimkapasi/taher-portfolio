import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { CountUp } from "@/components/motion/count-up";
import { Divider } from "@/components/ui/divider";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";

const facts = [
  {
    label: "Current role",
    value: "Digital Marketing Director, McubeGames",
  },
  {
    label: "Core focus",
    value:
      "Managing Meta & Google Ads and social media, driving conversions, customer acquisition and ROI",
  },
  {
    label: "Creator partnerships",
    value: "Campaigns that build reach and trust at launch",
  },
  {
    label: "Launch platforms",
    value: "PlayStation, Nintendo Switch, Xbox and PC",
  },
];

export function About() {
  return (
    <Section
      id="about"
      className="relative overflow-hidden bg-surface-dark !py-[clamp(4.25rem,8vw,8rem)] text-on-dark"
      containerClassName="relative"
      aria-labelledby="about-heading"
    >
      <MotionReveal type="fade-in" className="grid items-end gap-6 sm:grid-cols-12">
        <div className="sm:col-span-3">
          <Eyebrow className="mb-3 text-accent">01 / Introduction</Eyebrow>
          <p className="max-w-44 text-sm leading-relaxed text-on-dark/55">
            The person behind the performance.
          </p>
        </div>
        <div className="sm:col-span-9">
          <SectionHeading
            id="about-heading"
            className="text-[clamp(4.5rem,13vw,11rem)] leading-[0.75] text-on-dark"
          >
            About<span className="text-accent">.</span>
          </SectionHeading>
        </div>
      </MotionReveal>

      <Divider className="my-[clamp(2rem,4vw,4rem)] border-on-dark/20" />

      <div className="editorial-grid">
        <div className="col-span-12 lg:col-span-6">
          <MotionReveal>
            <p className="max-w-[12ch] font-display text-[clamp(2.4rem,5.6vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.055em] text-balance">
              I combine creativity with performance marketing<span className="text-accent">.</span>
            </p>
          </MotionReveal>
        </div>

        <MotionStagger className="col-span-12 mt-3 space-y-4 border-l border-on-dark/20 pl-5 text-on-dark/75 sm:pl-7 lg:col-span-6 lg:col-start-7 lg:mt-1">
          <MotionStaggerItem>
            <p className="text-body">
              I&apos;m a Performance Marketer with over three years of experience working with
              gaming and e-commerce brands.
            </p>
          </MotionStaggerItem>
          <MotionStaggerItem>
            <p className="text-body">
              As Digital Marketing Director at McubeGames, I manage Meta Ads, Google Ads,
              social media, website operations, e-commerce platforms, SEO and marketing
              analytics, with a strong focus on conversions, customer acquisition and ROI.
            </p>
          </MotionStaggerItem>
          <MotionStaggerItem>
            <p className="text-body">
              My hands-on experience also spans GA4, Meta Pixel, influencer collaborations,
              email marketing and product launch campaigns across PlayStation, Nintendo Switch,
              Xbox and PC.
            </p>
          </MotionStaggerItem>
        </MotionStagger>
      </div>

      <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-7 border-t border-on-dark/20 pt-[clamp(1.75rem,3vw,2.75rem)] lg:grid-cols-12 lg:items-end">
        <MotionReveal type="scale" className="relative lg:col-span-4">
          <div className="flex items-end gap-4">
            <strong className="font-display text-[clamp(5.25rem,10vw,8.5rem)] font-[850] leading-[0.72] tracking-[-0.09em] text-accent">
              <CountUp end={3} suffix="+" padStart={2} />
            </strong>
            <span className="mb-1 max-w-28 text-xs font-bold uppercase leading-relaxed tracking-[0.12em] text-on-dark/65 sm:mb-3">
              Years in performance marketing
            </span>
          </div>
        </MotionReveal>

        <MotionStagger className="grid gap-x-7 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
          {facts.map((fact) => (
            <MotionStaggerItem key={fact.label} className="border-l border-accent pl-4">
              <p className="text-eyebrow mb-1.5 text-accent">{fact.label}</p>
              <p className="max-w-xs text-sm font-semibold leading-[1.55] text-on-dark">
                {fact.value}
              </p>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </Section>
  );
}
