import { cn } from "../utils/cn";

type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  if (pageCount <= 1) {
    return null;
  }

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  const base = "grid h-[60px] place-items-center rounded-[10px] text-xl transition-colors";

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-[38px]">
      {pages.map((number) => (
        <button
          aria-current={number === page ? "page" : undefined}
          aria-label={`Page ${number}`}
          className={cn(
            base,
            "w-[60px]",
            number === page ? "bg-brand text-white" : "bg-beige hover:bg-brand/20",
          )}
          key={number}
          onClick={() => onPageChange(number)}
          type="button"
        >
          {number}
        </button>
      ))}
      <button
        className={cn(base, "w-24 bg-beige hover:bg-brand/20 disabled:opacity-50")}
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        type="button"
      >
        Next
      </button>
    </nav>
  );
}
