import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Pill({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-current px-3 py-1 font-display text-xs font-bold leading-none",
        className,
      )}
      {...props}
    />
  );
}
