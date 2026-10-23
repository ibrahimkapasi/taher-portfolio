"use client";

import { motion } from "framer-motion";
import { Megaphone, Radar, Rocket, SlidersHorizontal, Target } from "lucide-react";
import { useState } from "react";

import { MotionReveal } from "@/components/motion/motion-reveal";
import { motionEase } from "@/components/motion/variants";
import { Period } from "@/components/ui/period";
import { cn } from "@/lib/utils";

const inr = new Intl.NumberFormat("en-IN");
const rupees = (value: number) =>
  `₹${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)}`;

type Campaign = {
  id: string;
  name: string;
  badge?: string;
  spend: number;
  impressions: number;
  reach: number;
  purchases?: number;
  result: { value: string; label: string };
  cost: { value: string; label: string };
  headline: { value: string; label: string };
};

const campaigns: Campaign[] = [
  {
    id: "sales-ad",
    name: "Elder Scroll Sales Ad",
    badge: "Top performer",
    spend: 2885.34,
    impressions: 1457328,
    reach: 989950,
    result: { value: inr.format(989950), label: "People reached" },
    cost: { value: "₹1.98", label: "Per 1,000 impressions" },
    headline: { value: "₹1.98", label: "CPM across 14,57,328 impressions" },
  },
  {
    id: "purchases",
    name: "Website purchase campaign",
    badge: "Conversions",
    spend: 8257.01,
    impressions: 83732,
    reach: 31418,
    purchases: 95,
    result: { value: "95", label: "Website purchases" },
    cost: { value: "₹86.92", label: "Per purchase" },
    headline: { value: "95", label: "website purchases at ₹86.92 each" },
  },
  {
    id: "reach",
    name: "High-reach campaign",
    spend: 3062.68,
    impressions: 888639,
    reach: 530157,
    result: { value: inr.format(530157), label: "People reached" },
    cost: { value: "₹3.45", label: "Per 1,000 impressions" },
    headline: { value: "5,30,157", label: "people reached for ₹3,062.68" },
  },
];

const loop = [
  { title: "Track", copy: "Meta Pixel, GA4 and UTMs in place before a rupee is spent.", Icon: Radar },
  { title: "Test", copy: "Creatives, hooks and audiences tested side by side.", Icon: SlidersHorizontal },
  { title: "Optimize", copy: "Budget shifts to whatever lowers the cost per result.", Icon: Target },
  { title: "Scale", copy: "Winners get pushed and tired creatives get refreshed.", Icon: Rocket },
];

function FunnelBar({ label, value, ratio, tone, delay }: { label: string; value: string; ratio: number; tone: string; delay: number }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <span className="t-label text-muted">{label}</span>
        <span className="t-num text-[1.5rem] sm:text-[1.75rem]">{value}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-ink/[0.06]">
        <motion.div
          className={cn("h-full origin-left rounded-full", tone)}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: Math.max(ratio, 0.025) }}
          transition={{ duration: 0.8, delay, ease: motionEase }}
        />
      </div>
    </div>
  );
}

function CampaignDetail({ campaign }: { campaign: Campaign }) {
  return (
    <motion.div
      key={campaign.id}
      className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-10"
      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.35, ease: motionEase }}
    >
      <div className="lg:col-span-5">
        <p className="t-label text-muted">{campaign.name}</p>
        <p className="t-num mt-3 text-[clamp(3.75rem,8vw,6rem)] text-ink">{campaign.headline.value}</p>
        <p className="mt-3 max-w-[18rem] text-[1.0625rem] font-semibold leading-snug">{campaign.headline.label}</p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[0.875rem] font-semibold">
          Spend <span className="tabular text-accent-ink">{rupees(campaign.spend)}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center gap-6 lg:col-span-7">
        <FunnelBar label="Impressions" value={inr.format(campaign.impressions)} ratio={1} tone="bg-ink/20" delay={0} />
        <FunnelBar label="Reach" value={inr.format(campaign.reach)} ratio={campaign.reach / campaign.impressions} tone="bg-ink" delay={0.1} />
        {campaign.purchases !== undefined && (
          <FunnelBar
            label="Website purchases"
            value={inr.format(campaign.purchases)}
            ratio={campaign.purchases / campaign.impressions}
            tone="bg-accent"
            delay={0.2}
          />
        )}
        <p className="text-[0.8125rem] text-muted">Bars are scaled to this campaign&apos;s impressions. Very small values get a minimum visible width.</p>
      </div>
    </motion.div>
  );
}

function CampaignExplorer() {
  const [selectedId, setSelectedId] = useState(campaigns[0].id);
  const selected = campaigns.find((campaign) => campaign.id === selectedId) ?? campaigns[0];

  return (
    <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_2rem_4rem_rgb(23_23_21/0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-ink text-paper">
            <Megaphone className="size-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="font-semibold">Campaign results</p>
            <p className="text-[0.875rem] text-muted">Three confirmed Meta campaigns</p>
          </div>
        </div>
        <p className="t-label text-muted">Select a campaign to see its breakdown</p>
      </div>

      {/* Wide screens: an Ads Manager style table */}
      <div className="hidden lg:block">
        <table className="w-full text-left text-[0.9375rem]">
          <caption className="sr-only">Meta campaign results. Select a row to see its breakdown.</caption>
          <thead>
            <tr className="border-b border-ink/10 text-[0.8125rem] text-muted">
              <th scope="col" className="px-7 py-3 font-medium">Campaign</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Spend</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Impressions</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Reach</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Results</th>
              <th scope="col" className="px-7 py-3 text-right font-medium">Cost per result</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => {
              const isSelected = campaign.id === selected.id;
              return (
                <tr
                  key={campaign.id}
                  onClick={() => setSelectedId(campaign.id)}
                  className={cn(
                    "cursor-pointer border-b border-ink/[0.07] transition-colors duration-200 last:border-b-0",
                    isSelected ? "bg-accent/[0.08]" : "hover:bg-paper",
                  )}
                >
                  <th scope="row" className="px-7 py-4 font-normal">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedId(campaign.id);
                      }}
                      className="flex items-center gap-3 text-left"
                    >
                      <span
                        className={cn(
                          "grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors",
                          isSelected ? "border-accent bg-accent" : "border-ink/20",
                        )}
                        aria-hidden="true"
                      >
                        {isSelected && <span className="size-1.5 rounded-full bg-ink" />}
                      </span>
                      <span className="font-semibold">{campaign.name}</span>
                      {campaign.badge && (
                        <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[0.75rem] font-semibold text-accent-ink">{campaign.badge}</span>
                      )}
                    </button>
                  </th>
                  <td className="tabular px-4 py-4 text-right">{rupees(campaign.spend)}</td>
                  <td className="tabular px-4 py-4 text-right">{inr.format(campaign.impressions)}</td>
                  <td className="tabular px-4 py-4 text-right">{inr.format(campaign.reach)}</td>
                  <td className="px-4 py-4 text-right">
                    <span className="tabular block font-semibold">{campaign.result.value}</span>
                    <span className="block text-[0.75rem] text-muted">{campaign.result.label}</span>
                  </td>
                  <td className="px-7 py-4 text-right">
                    <span className="tabular block font-semibold">{campaign.cost.value}</span>
                    <span className="block text-[0.75rem] text-muted">{campaign.cost.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Phones and tablets: selectable campaign cards */}
      <ul className="grid gap-2 p-3 sm:grid-cols-3 lg:hidden" aria-label="Meta campaigns">
        {campaigns.map((campaign) => {
          const isSelected = campaign.id === selected.id;
          return (
            <li key={campaign.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(campaign.id)}
                className={cn(
                  "press flex h-full w-full flex-col rounded-2xl border p-4 text-left transition-colors duration-200",
                  isSelected ? "border-accent bg-accent/[0.08] ring-1 ring-accent" : "border-ink/10 hover:bg-paper",
                )}
              >
                <span className="font-semibold leading-tight">{campaign.name}</span>
                {campaign.badge && <span className="mt-1 text-[0.75rem] font-semibold text-accent-ink">{campaign.badge}</span>}
                <span className="mt-3 flex items-baseline gap-1.5">
                  <span className="t-num text-[1.5rem]">{campaign.result.value}</span>
                </span>
                <span className="text-[0.75rem] text-muted">{campaign.result.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-ink/10" aria-live="polite">
        <CampaignDetail campaign={selected} />
      </div>
    </div>
  );
}

function OptimizationLoop() {
  const positions = ["left-1/2 top-0 -translate-x-1/2", "right-0 top-1/2 -translate-y-1/2", "bottom-0 left-1/2 -translate-x-1/2", "left-0 top-1/2 -translate-y-1/2"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full">
        <circle cx="200" cy="200" r="150" fill="none" stroke="rgb(18 14 30 / 0.12)" strokeWidth="2" strokeDasharray="4 8" />
        <g className="slow-spin" style={{ transformOrigin: "200px 200px", animationDuration: "12s" }}>
          <circle cx="200" cy="50" r="7" fill="var(--accent)" />
          <circle cx="200" cy="50" r="16" fill="var(--accent)" opacity="0.15" />
        </g>
      </svg>
      {loop.map(({ title, Icon }, index) => (
        <div key={title} className={cn("absolute flex flex-col items-center gap-1.5", positions[index])}>
          <span className="grid size-14 place-items-center rounded-2xl bg-white text-ink shadow-[0_0.75rem_1.5rem_rgb(23_23_21/0.1)]">
            <Icon className="size-6" />
          </span>
          <span className="rounded-full bg-ink px-2.5 py-0.5 text-[0.75rem] font-semibold text-white">{title}</span>
        </div>
      ))}
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="t-label text-muted">Optimizing for</p>
          <p className="mt-1 font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.03em] [font-variation-settings:'wdth'_82]">
            Cost per
            <br />
            result
          </p>
        </div>
      </div>
    </div>
  );
}

export function MetaAds() {
  return (
    <section id="ads" aria-labelledby="ads-heading" className="relative overflow-hidden bg-paper text-ink">
      <div className="pointer-events-none absolute -right-[20%] -top-[10%] size-[min(50rem,110vw)] rounded-full bg-accent/[0.08] blur-[130px]" aria-hidden="true" />
      <div className="site-container section-y relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 t-label text-paper">
              <Megaphone className="size-4" aria-hidden="true" />
              Meta &amp; Instagram ads
            </p>
            <h2 id="ads-heading" className="t-h2 mt-6">
              Ads that earn their spend<Period />
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="t-dek text-muted">
              Campaigns planned around efficient reach and measurable purchases, with Meta Pixel and GA4 tracking so every
              result traces back to the spend behind it.
            </p>
          </MotionReveal>
        </div>

        <MotionReveal className="mt-14" amount={0.1}>
          <CampaignExplorer />
        </MotionReveal>

        <div className="mt-24 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MotionReveal>
              <h3 className="t-h3">How I run them</h3>
            </MotionReveal>
            <ol className="mt-8">
              {loop.map((step, index) => (
                <li key={step.title} className="border-t border-ink/12">
                  <MotionReveal delay={index * 0.05} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-5">
                    <span className="t-num pt-1 text-[1.35rem] text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-display text-[1.45rem] font-bold leading-tight tracking-[-0.02em]">{step.title}</p>
                      <p className="mt-1 text-muted">{step.copy}</p>
                    </div>
                  </MotionReveal>
                </li>
              ))}
            </ol>
          </div>
          <MotionReveal type="scale" className="lg:col-span-5 lg:col-start-8">
            <OptimizationLoop />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
