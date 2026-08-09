import { cn } from "../lib/cn";

type StarRatingProps = {
  rating: number;
  outOf?: number;
  className?: string;
};

export function StarRating({ rating, outOf = 5, className }: StarRatingProps) {
  const filled = Math.round(rating);

  return (
    <div
      className={cn("flex items-center gap-1 text-[#ffc700]", className)}
      role="img"
      aria-label={`Rated ${rating} out of ${outOf}`}
    >
      {Array.from({ length: outOf }, (_, index) => (
        <svg
          key={index}
          className="h-4 w-4"
          viewBox="0 0 20 20"
          fill={index < filled ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <path
            d="M10 1.5l2.6 5.6 6 .8-4.4 4.2 1 6-5.2-2.9-5.2 2.9 1-6L1.4 7.9l6-.8L10 1.5Z"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}
