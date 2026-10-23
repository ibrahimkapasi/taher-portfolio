import { CountUp } from "@/components/motion/count-up";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/motion-stagger";
import { Period } from "@/components/ui/period";
import { cn } from "@/lib/utils";

type Tone = "paid" | "creator" | "web";

type Score = {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail?: string;
  tone: Tone;
  className?: string;
};

const scores: Score[] = [
  {
    end: 1.93,
    decimals: 2,
    suffix: "M",
    label: "Google Ads impressions",
    detail: "39.5K clicks and 471 calls from the same search campaigns",
    tone: "paid",
    className: "sm:col-span-2 lg:row-span-2",
  },
  { end: 25, suffix: "K", label: "Instagram followers", detail: "Up from 525 in August 2023", tone: "creator" },
  { end: 727, suffix: "K", label: "New website users", detail: "Broader site audience, not tied to one channel", tone: "web" },
  { end: 1.46, decimals: 2, suffix: "M", label: "Meta ad impressions", detail: "On ₹2,885 of spend", tone: "paid" },
  { end: 95, label: "Website purchases", detail: "At ₹86.92 per purchase", tone: "paid" },
  { end: 4.17, decimals: 2, suffix: "K", label: "Google Ads conversions", tone: "paid" },
  { end: 500, suffix: "+", label: "GamingCon participants", tone: "creator" },
  { end: 4.96, decimals: 2, suffix: "%", label: "Search click-through rate", tone: "paid" },
  { end: 16, suffix: "K", label: "Local actions from search", tone: "paid" },
];

const toneStyles: Record<Tone, { dot: string; number: string; name: string }> = {
  paid: { dot: "bg-paper", number: "text-paper", name: "Paid media" },
  creator: { dot: "bg-accent", number: "text-accent", name: "Creator and social" },
  web: { dot: "border border-paper/70", number: "text-paper", name: "Website" },
};

export function Results() {
  return (
    <section id="results" aria-labelledby="results-heading" className="on-dark grain relative isolate overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[30rem] w-[min(70rem,140vw)] -translate-x-1/2 rounded-full bg-accent/[0.1] blur-[140px]" aria-hidden="true" />
      <div className="site-container section-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-7">
            <h2 id="results-heading" className="t-h2">
              The scoreboard<Period />
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="t-dek text-haze">
              Verified numbers from separate campaigns and channels. Orange marks creator and social work, white marks paid
              media.
            </p>
          </MotionReveal>
        </div>

        <MotionStagger as="dl" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" amount={0.1}>
          {scores.map((score) => {
            const tone = toneStyles[score.tone];
            const isHero = Boolean(score.className);
            return (
              <MotionStaggerItem
                key={score.label}
                className={cn(
                  "relative flex min-h-48 flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-2 p-6 sm:p-7",
                  score.className,
                )}
              >
                {isHero && (
                  <div
                    className="pointer-events-none absolute -bottom-40 -right-40 hidden aspect-square w-[26rem] lg:block rounded-full opacity-50 [background:var(--ring)] [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),black_calc(100%-1px))]"
                    aria-hidden="true"
                  />
                )}
                <dt className="flex items-center gap-2 text-[0.9375rem] font-medium text-haze">
                  <span className={cn("size-2 shrink-0 rounded-full", tone.dot)} aria-hidden="true" />
                  <span className="sr-only">{tone.name}: </span>
                  {score.label}
                </dt>
                <dd className="mt-auto pt-8">
                  <span
                    className={cn(
                      "t-num block",
                      tone.number,
                      isHero ? "text-[clamp(5rem,12vw,10rem)]" : "text-[clamp(3rem,5vw,4.25rem)]",
                    )}
                  >
                    <CountUp end={score.end} decimals={score.decimals} prefix={score.prefix} suffix={score.suffix} />
                  </span>
                  {score.detail && <span className="mt-3 block max-w-[22rem] text-[0.875rem] text-haze">{score.detail}</span>}
                </dd>
              </MotionStaggerItem>
            );
          })}
        </MotionStagger>
      </div>
    </section>
  );
}
