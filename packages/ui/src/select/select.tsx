import type { SelectHTMLAttributes } from "react";
import { cn } from "../utils";

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  isInvalid?: boolean;
};

export function Select({ className, isInvalid = false, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-md border bg-white px-3 text-sm text-zinc-950 shadow-sm transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isInvalid
          ? "border-red-400 focus-visible:ring-red-500"
          : "border-zinc-300 focus-visible:border-zinc-500 focus-visible:ring-zinc-500",
        className
      )}
      aria-invalid={isInvalid || undefined}
      {...props}
    >
      {children}
    </select>
  );
}
