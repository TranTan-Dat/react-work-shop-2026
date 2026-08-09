import { cn } from "../../../lib/cn";
import type { ProductColor } from "../../../types/product";

type ColorSelectorProps = {
  colors: ProductColor[];
  selected: string;
  onChange: (value: string) => void;
};

export function ColorSelector({ colors, selected, onChange }: ColorSelectorProps) {
  return (
    <div className="flex items-center gap-5">
      <span className="text-muted">Color</span>
      <div className="flex gap-3">
        {colors.map((color) => (
          <button
            key={color.value}
            aria-label={color.name}
            aria-pressed={selected === color.value}
            className={cn(
              "h-[30px] w-[30px] rounded-full",
              selected === color.value && "ring-2 ring-dark ring-offset-2"
            )}
            style={{ backgroundColor: color.value }}
            type="button"
            onClick={() => onChange(color.value)}
          />
        ))}
      </div>
    </div>
  );
}
