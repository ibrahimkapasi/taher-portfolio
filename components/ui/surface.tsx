import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SurfaceProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "light" | "dark";
};

export function Surface({ tone = "light", className, ...props }: SurfaceProps) {
  return (
    <div
      className={cn(
        "rounded-[clamp(1.25rem,2vw,2rem)] border p-[clamp(1.25rem,3vw,2.5rem)]",
        tone === "dark" ? "surface-dark border-transparent" : "surface-light border-border",
        className,
      )}
      {...props}
    />
  );
}
