import { Section } from "@/components/layout/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Divider } from "@/components/ui/divider";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const roles = [
  {
    company: "McubeGames India",
    role: "Digital Marketing Director",
    date: "Aug 2023 - Present",
    description:
      "Leading performance marketing, social media, and e-commerce operations for a gaming brand with a strong focus on growth, conversions, and ROI.",
    current: true,
  },
  {
    company: "Freelance",
    role: "Performance Marketing Consultant",
    date: "2023 - Present",
    description:
      "Managing Google Ads and Meta Ads campaigns for clients across industries including Real Estate and Finance, focused on lead generation, brand awareness, and ROI-driven strategies.",
  },
  {
    company: "Bharat Reality",
    role: "Website & Meta Ads Manager",
    date: "Jun 2025 - Jul 2025",
    description:
      "Developed and managed the official website and executed Meta Ads campaigns to generate quality leads and improve brand visibility.",
  },
  {
    company: "ClearPaths Finance",
    role: "Social Media Manager",
    date: "Oct 2025 - Nov 2025",
    description:
      "Managed social media work including content planning, posting, community engagement, and brand growth strategies.",
  },
  {
    company: "iLife Company",
    role: "Digital Marketing Executive",
    date: "Feb 2023 - Dec 2023",
    description:
      "Executed social media and ad campaigns, managed content, email marketing, website updates, and analyzed performance to support business growth.",
  },
];

const education = [
  {
    institution: "Rizvi College of Arts, Science & Commerce",
    date: "2020 – 2023",
    qualification: "Bachelor’s in Mass Media (Communication)",
  },
  {
    institution: "Weblinks Computers",
    date: "2020 – 2023",
    qualification: "Digital Marketing Course",
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      className="relative overflow-hidden bg-surface-dark !py-[clamp(4rem,7vw,7rem)] text-on-dark"
      aria-labelledby="experience-heading"
    >
      <div className="grid items-end gap-6 sm:grid-cols-12">
        <MotionReveal type="fade-in" className="sm:col-span-3">
          <Eyebrow className="mb-3 text-accent">03 / Career</Eyebrow>
          <p className="max-w-48 text-sm leading-relaxed text-on-dark/55">
            Roles across performance, social, web and e-commerce.
          </p>
        </MotionReveal>
        <MotionReveal className="sm:col-span-9">
          <SectionHeading
            id="experience-heading"
            className="text-[clamp(3.1rem,11vw,9.5rem)] leading-[0.78] text-on-dark"
          >
            Experience<span className="text-accent">.</span>
          </SectionHeading>
        </MotionReveal>
      </div>

      <Divider className="my-[clamp(2rem,4vw,3.5rem)] border-on-dark/20" />

      <div className="editorial-grid">
        <MotionReveal className="col-span-12 lg:col-span-3">
          <div className="max-w-56 lg:sticky lg:top-32">
            <span className="font-display text-[clamp(4.5rem,8vw,7.5rem)] font-[850] leading-none tracking-[-0.085em] text-accent">
              05
            </span>
            <p className="mt-2 border-t border-on-dark/20 pt-4 text-xs font-bold uppercase leading-relaxed tracking-[0.12em] text-on-dark/60">
              Roles recorded in the source portfolio
            </p>
          </div>
        </MotionReveal>

        <MotionStagger className="relative col-span-12 lg:col-span-9">
          <div className="absolute bottom-0 left-[0.34rem] top-0 w-px bg-on-dark/20 sm:left-[0.47rem]" aria-hidden="true" />
          {roles.map((item, index) => (
            <MotionStaggerItem
              key={`${item.company}-${item.role}`}
              className={cn(
                "relative grid border-t border-on-dark/20 pl-8 sm:grid-cols-12 sm:pl-11",
                item.current
                  ? "gap-4 py-7 sm:gap-6 sm:py-8"
                  : "gap-3 py-5 sm:gap-5 sm:py-6",
                index === roles.length - 1 && "border-b",
              )}
            >
              <span
                className={cn(
                  "absolute left-0 z-10 size-3 rounded-full border-2 border-surface-dark sm:size-4",
                  item.current ? "top-8" : "top-6",
                  item.current ? "bg-accent" : "bg-on-dark/40",
                )}
                aria-hidden="true"
              />

              <div className="min-w-0 sm:col-span-4">
                <p className="font-display text-lg font-bold leading-tight tracking-[-0.035em] text-on-dark/80">
                  {item.company}
                </p>
                <p className="mt-2 text-eyebrow text-accent">{item.date}</p>
              </div>

              <div className="sm:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3
                    className={cn(
                      "max-w-3xl font-display font-bold leading-[1.02] tracking-[-0.05em]",
                      item.current
                        ? "text-[clamp(2.4rem,5vw,5rem)] text-on-dark"
                        : "text-[clamp(1.65rem,2.8vw,2.75rem)] text-on-dark",
                    )}
                  >
                    {item.role}
                  </h3>
                  {item.current ? (
                    <span className="rounded-full border border-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-accent">
                      Current
                    </span>
                  ) : null}
                </div>
                <p className={cn(
                  "max-w-2xl text-base text-on-dark/65",
                  item.current ? "mt-4 leading-relaxed sm:text-lg" : "mt-3 leading-[1.6]",
                )}>
                  {item.description}
                </p>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>

      <div className="mt-[clamp(3rem,5vw,4.5rem)] grid gap-6 border-t border-on-dark/20 pt-[clamp(1.75rem,3vw,2.5rem)] lg:grid-cols-12 lg:items-start">
        <MotionReveal className="lg:col-span-4">
          <Eyebrow className="mb-3 text-accent">Education</Eyebrow>
          <h2 className="max-w-[14ch] font-display text-[clamp(1.85rem,3vw,3rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            Learning that shaped the work<span className="text-accent">.</span>
          </h2>
        </MotionReveal>

        <MotionStagger className="grid border-y border-on-dark/20 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
          {education.map((item, index) => (
            <MotionStaggerItem
              key={item.institution}
              className={cn(
                "min-w-0 py-5 sm:px-6 sm:py-6",
                index > 0 && "border-t border-on-dark/20 sm:border-l sm:border-t-0",
              )}
            >
              <p className="text-eyebrow text-accent">{item.date}</p>
              <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-[-0.035em] sm:text-xl">
                {item.institution}
              </h3>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-on-dark/65">
                {item.qualification}
              </p>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </Section>
  );
}
