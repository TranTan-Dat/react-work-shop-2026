import type { TextareaHTMLAttributes } from "react";
import { cn } from "../utils";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  isInvalid?: boolean;
};

export function Textarea({ className, isInvalid = false, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-md border bg-white px-3 py-2 text-sm text-zinc-950 shadow-sm transition-colors",
        "placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isInvalid
          ? "border-red-400 focus-visible:ring-red-500"
          : "border-zinc-300 focus-visible:border-zinc-500 focus-visible:ring-zinc-500",
        className
      )}
      aria-invalid={isInvalid || undefined}
      {...props}
    />
  );
}
