import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { DESIGN } from "@/constants/design";
import { cn } from "@/lib/utils/cn";

type HeadingTag = "h1" | "h2" | "h3" | "h4";
type HeadingVariant = HeadingTag | "hero";

const headingStyles: Record<HeadingVariant, string> = {
  hero: "font-bold leading-tight text-balance",
  h1: "font-bold leading-tight text-balance",
  h2: "font-bold leading-tight text-balance",
  h3: "font-semibold leading-snug text-balance",
  h4: "font-semibold leading-snug text-balance",
};

const headingSizes: Record<HeadingVariant, string> = {
  hero: DESIGN.typography.hero,
  h1: DESIGN.typography.h1,
  h2: DESIGN.typography.h2,
  h3: DESIGN.typography.h3,
  h4: DESIGN.typography.h4,
};

type HeadingProps<TTag extends ElementType = "h2"> = {
  as?: TTag;
  children: ReactNode;
  className?: string;
  variant?: HeadingVariant;
} & Omit<ComponentPropsWithoutRef<TTag>, "as" | "children" | "className">;

export function Heading<TTag extends HeadingTag = "h2">({
  as,
  children,
  className,
  variant,
  style,
  ...props
}: HeadingProps<TTag>) {
  const Tag = as ?? "h2";
  const visualVariant = variant ?? (Tag as HeadingVariant);

  return (
    <Tag
      className={cn(headingStyles[visualVariant], className)}
      style={{ fontSize: headingSizes[visualVariant], ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
