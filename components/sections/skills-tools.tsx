import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { PortraitSwap } from "@/components/sections/portrait-swap";
import { Divider } from "@/components/ui/divider";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const expertise = [
  { label: "Performance Marketing", size: "text-[clamp(1.65rem,4.5vw,4.4rem)]", core: true },
  { label: "Google Ads", size: "text-[clamp(1.5rem,3.5vw,3.4rem)]", core: true },
  { label: "Meta Ads", size: "text-[clamp(1.55rem,3.8vw,3.7rem)]", core: true },
  { label: "Social Media Strategy", size: "text-[clamp(1.3rem,2.7vw,2.65rem)]" },
  { label: "Influencer Marketing", size: "text-[clamp(1.3rem,2.6vw,2.55rem)]" },
  { label: "Analytics", size: "text-[clamp(1.25rem,2.3vw,2.25rem)]" },
  { label: "E-commerce Management", size: "text-[clamp(1.3rem,2.6vw,2.5rem)]" },
  { label: "Website Management", size: "text-[clamp(1.25rem,2.4vw,2.35rem)]" },
  { label: "Content & Branding", size: "text-[clamp(1.3rem,2.5vw,2.45rem)]" },
  { label: "Campaign Strategy", size: "text-[clamp(1.25rem,2.4vw,2.35rem)]" },
];

const toolGroups = [
  {
    number: "01",
    title: "Analytics & Tracking",
    tools: [
      ["GA4", "Google Analytics 4"],
      ["GSC", "Google Search Console"],
      ["GTM", "Google Tag Manager"],
      ["MP", "Meta Pixel"],
      ["UTM", "UTM Tracking"],
    ],
  },
  {
    number: "02",
    title: "Advertising Platforms",
    tools: [
      ["G", "Google Ads"],
      ["M", "Meta Ads Manager"],
    ],
  },
  {
    number: "03",
    title: "Website & SEO",
    tools: [
      ["W", "WordPress"],
      ["S", "Shopify"],
      ["SEO", "SEO"],
    ],
  },
  {
    number: "04",
    title: "E-commerce",
    tools: [
      ["a", "Amazon Seller Central"],
      ["F", "Flipkart Seller Hub"],
    ],
  },
  {
    number: "05",
    title: "Social Media & Marketing",
    tools: [
      ["M", "Meta Business Suite"],
      ["CP", "Content Planning"],
      ["CR", "Creator Outreach"],
      ["@", "Email Marketing"],
    ],
  },
];

export function SkillsTools() {
  return (
    <Section id="skills" className="relative overflow-hidden !py-[clamp(4.5rem,9vw,9rem)]" aria-labelledby="skills-heading">
      <div className="grid items-end gap-6 sm:grid-cols-12">
        <MotionReveal type="fade-in" className="sm:col-span-3">
          <Eyebrow className="mb-3">02 / Capabilities</Eyebrow>
          <p className="max-w-48 text-sm leading-relaxed text-muted">
            Strategy, execution and the platforms behind the work.
          </p>
        </MotionReveal>
        <MotionReveal className="sm:col-span-9">
          <SectionHeading
            id="skills-heading"
            className="text-[clamp(4.5rem,13vw,11rem)] leading-[0.75]"
          >
            Skills<span className="text-accent">.</span>
          </SectionHeading>
        </MotionReveal>
      </div>

      <Divider className="my-[clamp(2rem,4.5vw,4rem)]" />

      <div className="grid gap-9 lg:grid-cols-12 lg:items-center">
        <MotionStagger className="flex flex-wrap content-center items-center gap-x-2.5 gap-y-2.5 sm:gap-x-3 lg:col-span-8">
          {expertise.map((skill) => (
            <MotionStaggerItem key={skill.label}>
              <span
                className={cn(
                  "group inline-flex max-w-full cursor-default items-center justify-center rounded-full border px-[0.45em] py-[0.2em] text-center font-display font-bold leading-[0.95] tracking-[-0.055em] transition-[background-color,color,border-color] duration-300 max-[360px]:px-[0.38em] max-[360px]:text-[1.3rem]",
                  skill.core
                    ? "border-accent bg-accent text-foreground hover:bg-foreground hover:text-on-dark"
                    : "border-border bg-surface hover:border-foreground hover:bg-foreground hover:text-on-dark",
                  skill.size,
                )}
              >
                <span className="min-w-0">{skill.label}</span>
                <span
                  className="ml-[0.28em] size-[0.14em] shrink-0 rounded-full bg-current opacity-60"
                  aria-hidden="true"
                />
              </span>
            </MotionStaggerItem>
          ))}
        </MotionStagger>

        <div className="lg:col-span-4 lg:pl-4">
          <div className="mx-auto w-full max-w-[26rem] lg:rotate-[1deg]">
            <PortraitSwap />
          </div>
        </div>
      </div>

      <div id="tools" className="pt-[clamp(5rem,10vw,9.5rem)]" aria-labelledby="tools-heading">
        <div className="editorial-grid items-end">
          <MotionReveal className="col-span-12 md:col-span-7">
            <SectionHeading id="tools-heading">
              Tools<span className="text-accent">.</span>
            </SectionHeading>
          </MotionReveal>
          <MotionReveal delay={0.12} className="col-span-12 md:col-span-4 md:col-start-9">
            <p className="copy-width text-body text-muted">
              The analytics, advertising, commerce and publishing platforms used across the work.
            </p>
          </MotionReveal>
        </div>

        <MotionStagger className="mt-[clamp(2.25rem,5vw,4.25rem)] border-t border-border">
          {toolGroups.map((group) => (
            <MotionStaggerItem
              key={group.title}
              className="grid gap-5 border-b border-border py-6 sm:grid-cols-12 sm:items-start sm:py-8"
            >
              <div className="flex items-baseline gap-4 sm:col-span-4">
                <span className="font-display text-sm font-bold text-accent">{group.number}</span>
                <h3 className="font-display text-xl font-bold tracking-[-0.035em] sm:text-2xl">
                  {group.title}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-3 sm:col-span-8" aria-label={`${group.title} tools`}>
                {group.tools.map(([mark, name]) => (
                  <li
                    key={name}
                    className="group flex min-h-14 items-center gap-3 rounded-full border border-border bg-surface py-2 pl-2 pr-4 transition-[border-color,background-color] duration-300 hover:border-foreground hover:bg-background"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-foreground font-display text-[0.65rem] font-extrabold tracking-[-0.04em] text-on-dark transition-colors duration-300 group-hover:bg-accent group-hover:text-foreground">
                      {mark}
                    </span>
                    <span className="text-sm font-bold leading-tight">{name}</span>
                  </li>
                ))}
              </ul>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </Section>
  );
}
