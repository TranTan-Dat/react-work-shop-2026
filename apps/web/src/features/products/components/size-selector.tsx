import { cn } from "../../../lib/cn";
import type { ProductSize } from "../../../types/product";

type SizeSelectorProps = {
  sizes: ProductSize[];
  selected: string;
  onChange: (value: string) => void;
};

export function SizeSelector({ sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div className="flex items-center gap-5">
      <span className="text-muted">Size</span>
      <div className="flex gap-2">
        {sizes.map((size) => (
          <button
            key={size.value}
            aria-pressed={selected === size.value}
            className={cn(
              "grid h-[30px] w-[30px] place-items-center rounded text-xs font-medium",
              selected === size.value ? "bg-brand text-white" : "bg-beige text-dark"
            )}
            type="button"
            onClick={() => onChange(size.value)}
          >
            {size.label}
          </button>
        ))}
      </div>
    </div>
  );
}
