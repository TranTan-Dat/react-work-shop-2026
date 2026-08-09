import { cn } from "../lib/cn";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className="mt-16 flex flex-wrap justify-center gap-4 sm:gap-9">
      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          aria-current={pageNumber === page ? "page" : undefined}
          className={cn(
            "grid h-[60px] w-[60px] place-items-center rounded-[10px] text-base font-medium",
            pageNumber === page ? "bg-brand text-white" : "bg-beige text-dark hover:bg-brand/10"
          )}
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        className="grid h-[60px] place-items-center rounded-[10px] bg-beige px-6 text-base font-medium text-dark hover:bg-brand/10 disabled:opacity-50"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
      >
        Next
      </button>
    </nav>
  );
}
