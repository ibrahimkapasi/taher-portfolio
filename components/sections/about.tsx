import Image from "next/image";

import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Period } from "@/components/ui/period";

const facts = [
  {
    label: "Current role",
    value: "Digital Marketing Director, McubeGames",
  },
  {
    label: "Core focus",
    value: "Managing Meta & Google Ads and social media, driving conversions, customer acquisition and ROI",
  },
  {
    label: "Creator partnerships",
    value: "Campaigns that build reach and trust at launch",
    tone: "creator",
  },
  {
    label: "Launch platforms",
    value: "PlayStation, Nintendo Switch, Xbox and PC",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y bg-paper text-ink">
      <div className="site-container grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        <MotionReveal type="image" className="relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:max-w-none">
          <figure className="relative">
            <div className="rounded-[2rem] bg-blend p-[3px] shadow-[0_2rem_4rem_rgb(23_23_21/0.14)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-ink-3">
                <Image
                  src="/images/taher-skills-editorial.png"
                  alt="Portrait of Taher in a dark overshirt"
                  fill
                  sizes="(max-width: 1024px) 90vw, 36vw"
                  className="object-cover object-[60%_30%]"
                />
              </div>
            </div>
            <div className="absolute -right-2 -top-5 rotate-[5deg] rounded-2xl bg-white px-4 py-3 shadow-[0_1rem_2rem_rgb(23_23_21/0.16)] sm:-right-6">
              <p className="t-num text-[2.6rem] text-accent-ink">3+</p>
              <p className="mt-1 max-w-[8.5rem] text-[0.8125rem] font-semibold leading-tight">years in performance marketing</p>
            </div>
            <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-ink/80 px-4 py-3 text-[0.8125rem] text-paper backdrop-blur-md sm:inset-x-4 sm:bottom-4">
              <span className="font-semibold">Taher</span>
              <span className="text-right text-haze">Strategy / Creative / Influence / Performance</span>
            </figcaption>
          </figure>
        </MotionReveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <MotionReveal>
            <h2 id="about-heading" className="t-h2">
              The marketer behind the feed<Period />
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.08} className="mt-8 max-w-[38rem] space-y-5 t-dek text-muted">
            <p>
              I&apos;m a performance marketer with over three years of experience growing gaming and e-commerce brands.
            </p>
            <p>
              As Digital Marketing Director at McubeGames, I run Meta and Instagram ads, influencer collaborations, social
              media, Google Ads, the website, SEO and marketing analytics, with a strong focus on conversions, customer
              acquisition and ROI.
            </p>
            <p>
              I&apos;ve marketed launches for major titles across PlayStation, Nintendo Switch, Xbox and PC. The work I
              like best is creative enough to stop the scroll and measured well enough to prove it paid off.
            </p>
          </MotionReveal>

          <MotionStagger className="mt-12">
            <dl className="grid gap-x-8 sm:grid-cols-2">
            {facts.map((fact) => (
              <MotionStaggerItem key={fact.label} className="border-t border-ink/15 py-5">
                <dt className="flex items-center gap-2 t-label text-muted">
                  {fact.tone === "creator" && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                  {fact.label}
                </dt>
                <dd className="mt-2 text-[1.0625rem] font-semibold leading-snug">{fact.value}</dd>
              </MotionStaggerItem>
            ))}
            </dl>
          </MotionStagger>
        </div>
      </div>
    </section>
  );
}
