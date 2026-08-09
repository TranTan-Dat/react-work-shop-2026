import { useState } from "react";
import { cn } from "../../../lib/cn";

type ProductGalleryProps = {
  active: string;
  thumbnails: string[];
  alt: string;
};

export function ProductGallery({ active, thumbnails, alt }: ProductGalleryProps) {
  const [selected, setSelected] = useState(active);

  return (
    <div className="grid gap-8 sm:grid-cols-[76px_1fr]">
      <div className="grid grid-cols-4 gap-4 sm:grid-cols-1">
        {thumbnails.map((thumbnail, index) => (
          <button
            key={`${thumbnail}-${index}`}
            aria-label={`Show image ${index + 1}`}
            className={cn(
              "h-20 w-20 overflow-hidden rounded-[10px] bg-beige",
              selected === thumbnail && "ring-2 ring-brand"
            )}
            type="button"
            onClick={() => setSelected(thumbnail)}
          >
            <img
              alt=""
              className="h-full w-full object-cover"
              decoding="async"
              loading="lazy"
              src={thumbnail}
            />
          </button>
        ))}
      </div>
      <div className="grid min-h-[500px] place-items-center rounded-[10px] bg-beige p-8">
        <img alt={alt} className="max-h-[430px] object-contain" src={selected} />
      </div>
    </div>
  );
}
