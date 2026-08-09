import type { HTMLAttributes } from "react";
import { cn } from "../utils";

export type BadgeVariant = "danger" | "fresh" | "brand";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const variants: Record<BadgeVariant, string> = {
  danger: "bg-[#e97171] text-white",
  fresh: "bg-[#2ec1ac] text-white",
  brand: "bg-[#b88e2f] text-white"
};

export function Badge({ className, variant = "brand", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "grid h-12 w-12 place-items-center rounded-full text-base font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
