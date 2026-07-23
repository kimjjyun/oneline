import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "ghost";

export function buttonClassName(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(
    "inline-flex min-h-14 items-center justify-center rounded-[18px] px-6 text-[17px] font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-40",
    variant === "primary" &&
      "bg-primary text-primary-foreground hover:bg-foreground/90",
    variant === "ghost" && "text-muted-foreground hover:bg-muted hover:text-foreground",
    className,
  );
}
