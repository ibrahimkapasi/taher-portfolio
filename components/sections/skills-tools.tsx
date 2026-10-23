import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Period } from "@/components/ui/period";
import { cn } from "@/lib/utils";

type Tone = "creator" | "paid" | "core" | "plain";

const skills: { label: string; tone: Tone }[] = [
  { label: "Influencer Marketing", tone: "creator" },
  { label: "Meta Ads", tone: "paid" },
  { label: "Instagram Ads", tone: "paid" },
  { label: "Performance Marketing", tone: "core" },
  { label: "Google Ads", tone: "paid" },
  { label: "Social Media Strategy", tone: "plain" },
  { label: "Content & Branding", tone: "plain" },
  { label: "Campaign Strategy", tone: "plain" },
  { label: "Analytics", tone: "plain" },
  { label: "E-commerce Management", tone: "plain" },
  { label: "Website Management", tone: "plain" },
];

const skillStyles: Record<Tone, string> = {
  creator: "bg-accent text-ink text-[clamp(1.6rem,3.6vw,3.25rem)]",
  paid: "bg-ink text-paper text-[clamp(1.5rem,3.2vw,2.9rem)]",
  core: "border-2 border-ink bg-transparent text-ink text-[clamp(1.5rem,3.2vw,2.9rem)]",
  plain: "border border-ink/15 bg-white text-ink text-[clamp(1.2rem,2.2vw,1.9rem)]",
};

type AppTone = "paid" | "creator" | "data" | "web";

const toolGroups: { title: string; tools: [string, string, AppTone][] }[] = [
  {
    title: "Analytics and tracking",
    tools: [
      ["GA4", "Google Analytics 4", "data"],
      ["GSC", "Search Console", "data"],
      ["GTM", "Tag Manager", "data"],
      ["MP", "Meta Pixel", "data"],
      ["UTM", "UTM Tracking", "data"],
    ],
  },
  {
    title: "Advertising",
    tools: [
      ["G", "Google Ads", "paid"],
      ["M", "Meta Ads Manager", "paid"],
    ],
  },
  {
    title: "Social and creators",
    tools: [
      ["M", "Meta Business Suite", "creator"],
      ["CP", "Content Planning", "creator"],
      ["CR", "Creator Outreach", "creator"],
      ["@", "Email Marketing", "creator"],
    ],
  },
  {
    title: "Website and SEO",
    tools: [
      ["W", "WordPress", "web"],
      ["S", "Shopify", "web"],
      ["SEO", "SEO", "web"],
    ],
  },
  {
    title: "E-commerce",
    tools: [
      ["a", "Amazon Seller Central", "web"],
      ["F", "Flipkart Seller Hub", "web"],
    ],
  },
];

const appStyles: Record<AppTone, string> = {
  paid: "bg-ink text-paper",
  creator: "bg-accent text-ink",
  data: "bg-accent-soft text-ink",
  web: "bg-paper text-ink ring-1 ring-inset ring-ink/10",
};

export function SkillsTools() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-y relative overflow-hidden bg-paper text-ink">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-7">
            <h2 id="skills-heading" className="t-h2">
              The toolkit<Period />
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="t-dek text-muted">The skills behind the campaigns, and the platforms they run on.</p>
          </MotionReveal>
        </div>

        <MotionStagger as="ul" className="mt-12 flex flex-wrap gap-2.5 sm:gap-3" aria-label="Skills">
          {skills.map((skill) => (
            <MotionStaggerItem
              key={skill.label}
              as="li"
              type="scale"
              className={cn(
                "rounded-full px-[0.6em] py-[0.25em] font-display font-extrabold leading-[1.05] tracking-[-0.03em] [font-variation-settings:'wdth'_82]",
                skillStyles[skill.tone],
              )}
            >
              {skill.label}
            </MotionStaggerItem>
          ))}
        </MotionStagger>

        <div className="mt-24">
          <MotionReveal>
            <h3 className="t-h3">Tools on the home screen</h3>
          </MotionReveal>
          <MotionStagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6" amount={0.1}>
            {toolGroups.map((group, index) => (
              <MotionStaggerItem
                key={group.title}
                as="li"
                className={cn(
                  "rounded-[1.75rem] bg-white p-5 shadow-[0_1rem_2.5rem_rgb(23_23_21/0.06)] sm:p-6",
                  index < 2 ? "lg:col-span-3" : "lg:col-span-2",
                )}
              >
                <p className="font-display text-[1.2rem] font-bold tracking-[-0.02em]">{group.title}</p>
                <ul className="mt-5 grid grid-cols-3 gap-x-2 gap-y-5 sm:grid-cols-4 lg:grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))]" aria-label={`${group.title} tools`}>
                  {group.tools.map(([mark, name, tone]) => (
                    <li key={name} className="flex flex-col items-center gap-2 text-center">
                      <span
                        className={cn(
                          "grid size-14 place-items-center rounded-[1.1rem] font-display text-[0.95rem] font-extrabold tracking-[-0.02em] shadow-[0_0.5rem_1rem_rgb(23_23_21/0.08)]",
                          appStyles[tone],
                        )}
                        aria-hidden="true"
                      >
                        {mark}
                      </span>
                      <span className="text-[0.75rem] font-medium leading-tight text-muted">{name}</span>
                    </li>
                  ))}
                </ul>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </div>
    </section>
  );
}
