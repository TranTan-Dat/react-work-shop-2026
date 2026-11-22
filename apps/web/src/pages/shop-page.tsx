import { useSearchParams } from "react-router";
import { routes } from "../app/config";
import { Pagination } from "../components/pagination";
import { EmptyState, ErrorMessage } from "../components/query-state";
import { Container } from "../components/container";
import { FilterIcon, GridIcon, ListIcon } from "../components/icons";
import { ProductGrid, ProductGridSkeleton } from "../features/products/components/product-grid";
import { useCategories, useShopProducts } from "../features/products/hooks/use-shop-products";
import type { ProductSort } from "../features/products/types";
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from "../features/products/utils";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";

const sortOptions: Array<{ value: ProductSort; label: string }> = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name" },
];

function toPositiveInt(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const pageSize = toPositiveInt(params.get("size"), DEFAULT_PAGE_SIZE);
  const sort = (sortOptions.find((option) => option.value === params.get("sort"))?.value ?? "default") as ProductSort;
  const category = params.get("category") ?? undefined;
  const search = params.get("q") ?? undefined;
  const view = params.get("view") === "list" ? "list" : "grid";

  const { result, isLoading, isError, refetch } = useShopProducts({
    page: toPositiveInt(params.get("page"), 1),
    pageSize,
    sort,
    category,
    search,
  });
  const categories = useCategories();

  function update(changes: Record<string, string | undefined>, resetPage = true) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    }
    if (resetPage) {
      next.delete("page");
    }
    setParams(next);
  }

  const controlClass = "h-[55px] bg-white px-4 text-xl text-subtle outline-none focus-visible:ring-2 focus-visible:ring-brand";

  return (
    <>
      <PageBanner title="Shop" trail={[{ label: "Shop", to: routes.shop }]} />

      <section aria-label="Product filters" className="bg-beige">
        <Container className="flex min-h-[100px] flex-wrap items-center justify-between gap-4 py-4" width={1440}>
          <div className="flex flex-wrap items-center gap-6 lg:pl-[50px]">
            <label className="flex items-center gap-4 text-xl">
              <FilterIcon height={28} width={28} />
              <span className="sr-only">Filter by category</span>
              <select
                aria-label="Filter by category"
                className="bg-transparent text-xl outline-none"
                onChange={(event) => update({ category: event.target.value || undefined })}
                value={category ?? ""}
              >
                <option value="">Filter</option>
                {categories.data?.map((item) => (
                  <option key={item.id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <button aria-label="Grid view" aria-pressed={view === "grid"} className={view === "grid" ? "text-brand" : ""} onClick={() => update({ view: undefined }, false)} type="button">
              <GridIcon />
            </button>
            <button aria-label="List view" aria-pressed={view === "list"} className={view === "list" ? "text-brand" : ""} onClick={() => update({ view: "list" }, false)} type="button">
              <ListIcon />
            </button>
            <span className="hidden h-9 w-px bg-subtle sm:block" />
            <p aria-live="polite" className="text-base">
              {result.total === 0
                ? "Showing 0 results"
                : `Showing ${result.from}–${result.to} of ${result.total} results`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:pr-[50px]">
            <label className="flex items-center gap-4 text-xl">
              Show
              <select
                className={`${controlClass} w-[75px]`}
                onChange={(event) => update({ size: event.target.value })}
                value={pageSize}
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-4 text-xl">
              Short by
              <select
                className={`${controlClass} w-[188px]`}
                onChange={(event) => update({ sort: event.target.value === "default" ? undefined : event.target.value })}
                value={sort}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Container>
      </section>

      <Container className="py-16" width={1240}>
        {search ? (
          <p className="mb-8 text-xl">
            Results for “{search}”{" "}
            <button className="ml-2 text-base text-brand underline" onClick={() => update({ q: undefined })} type="button">
              Clear
            </button>
          </p>
        ) : null}
        {isLoading ? <ProductGridSkeleton count={pageSize} /> : null}
        {isError ? <ErrorMessage message="Unable to load products." onRetry={() => void refetch()} /> : null}
        {!isLoading && !isError && result.total === 0 ? <EmptyState>No products found.</EmptyState> : null}
        {result.items.length > 0 ? <ProductGrid products={result.items} view={view} /> : null}

        <div className="mt-16">
          <Pagination
            onPageChange={(page) => update({ page: page === 1 ? undefined : String(page) }, false)}
            page={result.page}
            pageCount={result.pageCount}
          />
        </div>
      </Container>

      <FeatureBar />
    </>
  );
}
