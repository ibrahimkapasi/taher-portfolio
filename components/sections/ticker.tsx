import { cn } from "@/lib/utils";

const creatorStats = [
  "525 to 25K Instagram followers",
  "1.4M+ social impressions",
  "15% engagement",
  "2,212+ posts published",
  "500+ GamingCon participants",
  "200K+ event impressions",
];

const paidStats = [
  "14,57,328 impressions for ₹2,885",
  "₹1.98 CPM",
  "95 website purchases",
  "₹86.92 per purchase",
  "1.93M search impressions",
  "4.17K conversions",
];

function Spark() {
  return (
    <svg viewBox="0 0 24 24" className="mx-[0.6em] size-[0.7em] shrink-0" aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" />
    </svg>
  );
}

function Tape({ items, tone, dir }: { items: string[]; tone: "creator" | "paid"; dir: "left" | "right" }) {
  const run = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center whitespace-nowrap">
          {item}
          <Spark />
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={cn(
        "absolute left-1/2 top-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 py-[0.55em] font-display text-[clamp(1.2rem,2.3vw,2rem)] font-extrabold tracking-[-0.02em] shadow-[0_1rem_2.5rem_rgb(0_0_0/0.35)] [font-variation-settings:'wdth'_85]",
        tone === "creator" ? "-rotate-[4deg] bg-accent text-ink" : "z-10 rotate-[3deg] bg-paper text-ink",
      )}
    >
      <div className="tape-track" data-dir={dir}>
        {run}
        {run}
      </div>
    </div>
  );
}

export function Ticker() {
  return (
    <section
      aria-label="Results at a glance"
      className="tape relative h-[clamp(9.5rem,20vw,15rem)] overflow-hidden bg-ink"
    >
      <ul className="sr-only">
        {[...creatorStats, ...paidStats].map((stat) => (
          <li key={stat}>{stat}</li>
        ))}
      </ul>
      <div aria-hidden="true">
        <Tape items={creatorStats} tone="creator" dir="left" />
        <Tape items={paidStats} tone="paid" dir="right" />
      </div>
    </section>
  );
}
