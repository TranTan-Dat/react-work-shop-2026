type QuantityStepperProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  label?: string;
};

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  label = "Quantity",
}: QuantityStepperProps) {
  return (
    <div
      aria-label={label}
      className="inline-flex h-16 w-[123px] items-center justify-between rounded-[10px] border border-subtle px-5"
      role="group"
    >
      <button
        aria-label="Decrease quantity"
        className="text-base font-medium disabled:opacity-40"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        type="button"
      >
        -
      </button>
      <span aria-live="polite" className="text-base font-medium">
        {value}
      </span>
      <button
        aria-label="Increase quantity"
        className="text-base font-medium disabled:opacity-40"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        type="button"
      >
        +
      </button>
    </div>
  );
}
