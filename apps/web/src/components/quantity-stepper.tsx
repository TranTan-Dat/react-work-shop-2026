import { cn } from "../lib/cn";

type QuantityStepperProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
};

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  className
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        "flex h-16 w-fit items-center gap-6 rounded-[10px] border border-muted px-6",
        className
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        className="text-lg disabled:opacity-40"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <span aria-live="polite" className="min-w-4 text-center text-base">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className="text-lg disabled:opacity-40"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}
