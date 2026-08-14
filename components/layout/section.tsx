import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionProps<T extends ElementType = "section"> = {
  as?: T;
  children: ReactNode;
  containerClassName?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

export function Section<T extends ElementType = "section">({
  as,
  children,
  className,
  containerClassName,
  ...props
}: SectionProps<T>) {
  const Component = as ?? "section";

  return (
    <Component className={cn("section-space", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </Component>
  );
}
