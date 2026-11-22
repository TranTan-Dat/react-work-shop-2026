import { StarIcon } from "./icons";

export function Rating({ value, className }: { value: number; className?: string }) {
  const filled = Math.round(value);

  return (
    <div aria-label={`Rated ${value} out of 5`} className={`flex gap-1 ${className ?? ""}`} role="img">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon
          className={star <= filled ? "text-star" : "text-line"}
          height={20}
          key={star}
          width={20}
        />
      ))}
    </div>
  );
}
