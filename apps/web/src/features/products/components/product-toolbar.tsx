import { Select } from "@react-workshop/ui/select";

export type SortOption = "default" | "price-asc" | "price-desc" | "name-asc";

type ProductToolbarProps = {
  resultCount: number;
  rangeStart: number;
  rangeEnd: number;
  pageSize: number;
  pageSizeOptions: number[];
  onPageSizeChange: (size: number) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
};

export function ProductToolbar({
  resultCount,
  rangeStart,
  rangeEnd,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  sort,
  onSortChange
}: ProductToolbarProps) {
  return (
    <section className="bg-beige py-8">
      <div className="mx-auto flex w-[min(1240px,calc(100%-32px))] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="flex items-center gap-2 font-medium">
            <FilterIcon /> Filter
          </span>
          <span className="hidden h-9 w-px bg-line sm:block" aria-hidden="true" />
          <GridIcon />
          <ListIcon />
          <span className="hidden h-9 w-px bg-line sm:block" aria-hidden="true" />
          <span className="text-muted">
            {resultCount === 0
              ? "No results"
              : `Showing ${rangeStart}-${rangeEnd} of ${resultCount} results`}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm">
            Show
            <Select
              className="h-[55px] w-[75px] rounded-none border-0 bg-white text-center"
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            Sort by
            <Select
              className="h-[55px] w-[188px] rounded-none border-0 bg-white"
              value={sort}
              onChange={(event) => onSortChange(event.target.value as SortOption)}
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
            </Select>
          </label>
        </div>
      </div>
    </section>
  );
}

function FilterIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect height="7" rx="1" width="7" x="3" y="3" />
      <rect height="7" rx="1" width="7" x="14" y="3" />
      <rect height="7" rx="1" width="7" x="3" y="14" />
      <rect height="7" rx="1" width="7" x="14" y="14" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
