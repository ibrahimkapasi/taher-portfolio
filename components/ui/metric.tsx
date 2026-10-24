import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type MetricProps = HTMLAttributes<HTMLDivElement> & {
  value: ReactNode;
  label: ReactNode;
  detail?: ReactNode;
};

export function Metric({ value, label, detail, className, ...props }: MetricProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      <strong className="text-metric text-accent">{value}</strong>
      <span className="font-display text-sm font-bold tracking-[-0.02em]">{label}</span>
      {detail ? <span className="text-sm leading-relaxed text-muted">{detail}</span> : null}
    </div>
  );
}
