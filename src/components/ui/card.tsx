import type { HTMLAttributes } from "react";

import { surface } from "@/constants/design";
import { cn } from "@/utils/cn";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "div" | "section";
  variant?: "soft" | "compact" | "interactive" | "plain";
};

export function Card({
  as: Component = "div",
  className,
  variant = "soft",
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        variant === "soft" && surface.softCard,
        variant === "compact" && surface.compactCard,
        variant === "interactive" && surface.interactiveCard,
        variant === "plain" && "bg-transparent",
        className,
      )}
      {...props}
    />
  );
}
