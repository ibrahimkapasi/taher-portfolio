import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Period } from "@/components/ui/period";
import { cn } from "@/lib/utils";

const roles = [
  {
    company: "McubeGames India",
    role: "Digital Marketing Director",
    date: "Aug 2023 – Present",
    description:
      "Leading performance marketing, influencer partnerships, social media and e-commerce operations for a gaming brand, with a strong focus on growth, conversions and ROI.",
    current: true,
  },
  {
    company: "Freelance",
    role: "Performance Marketing Consultant",
    date: "2023 – Present",
    description:
      "Managing Google Ads and Meta Ads campaigns for clients in industries including real estate and finance, focused on lead generation, brand awareness and ROI.",
  },
  {
    company: "ClearPaths Finance",
    role: "Social Media Manager",
    date: "Oct 2025 – Nov 2025",
    description: "Managed content planning, posting, community engagement and brand growth strategy.",
  },
  {
    company: "Bharat Reality",
    role: "Website & Meta Ads Manager",
    date: "Jun 2025 – Jul 2025",
    description:
      "Built and managed the official website and ran Meta Ads campaigns to generate quality leads and improve brand visibility.",
  },
  {
    company: "iLife Company",
    role: "Digital Marketing Executive",
    date: "Feb 2023 – Dec 2023",
    description:
      "Executed social media and ad campaigns, managed content, email marketing and website updates, and analyzed performance to support growth.",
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
    <section id="experience" aria-labelledby="experience-heading" className="on-dark section-y relative overflow-hidden bg-ink text-paper">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-7">
            <h2 id="experience-heading" className="t-h2">
              Experience<Period />
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="t-dek text-haze">Roles across paid media, creators, social, web and e-commerce.</p>
          </MotionReveal>
        </div>

        <MotionStagger as="ol" className="mt-14 border-b border-white/12">
          {roles.map((item) => (
            <MotionStaggerItem
              key={`${item.company}-${item.role}`}
              as="li"
              className="grid gap-3 border-t border-white/12 py-7 sm:py-9 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="flex items-center gap-2.5 font-semibold text-paper">
                  <span
                    className={cn("size-2 shrink-0 rounded-full", item.current ? "bg-accent" : "bg-white/25")}
                    aria-hidden="true"
                  />
                  {item.company}
                </p>
                <p className="mt-1 pl-[1.125rem] text-[0.9375rem] text-haze">{item.date}</p>
              </div>
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3
                    className={cn(
                      "font-display font-extrabold leading-[0.98] tracking-[-0.03em] [font-variation-settings:'wdth'_82]",
                      item.current ? "text-[clamp(2.1rem,4.4vw,3.75rem)]" : "text-[clamp(1.6rem,2.8vw,2.4rem)]",
                    )}
                  >
                    {item.role}
                  </h3>
                  {item.current && (
                    <span className="rounded-full bg-accent px-3 py-1 text-[0.8125rem] font-semibold text-ink">Now</span>
                  )}
                </div>
                <p className="mt-3 max-w-[44rem] text-haze">{item.description}</p>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>

        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <h3 className="t-h3">Education</h3>
          </MotionReveal>
          <MotionStagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {education.map((item) => (
              <MotionStaggerItem key={item.institution} as="li" className="rounded-[1.5rem] bg-ink-2 p-6">
                <p className="text-[0.875rem] text-haze">{item.date}</p>
                <p className="mt-3 font-display text-[1.35rem] font-bold leading-tight tracking-[-0.02em]">{item.institution}</p>
                <p className="mt-2 text-haze">{item.qualification}</p>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </div>
    </section>
  );
}
