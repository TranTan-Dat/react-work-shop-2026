import { useMemo, useState } from "react";
import { Pagination } from "../components/pagination";
import { ProductCard } from "../components/product-card";
import { useAddToCart } from "../features/cart/hooks/use-add-to-cart";
import { ProductToolbar, type SortOption } from "../features/products/components/product-toolbar";
import { useProducts } from "../features/products/hooks/use-products";
import { FeatureHighlights } from "../layout/feature-highlights";
import { PageBanner } from "../layout/page-banner";
import { formatCurrency } from "../lib/format-currency";

const PAGE_SIZE_OPTIONS = [8, 16];
const DEFAULT_PAGE_SIZE = 8;

export function ShopPage() {
  const productsQuery = useProducts();
  const addToCart = useAddToCart();
  const [sort, setSort] = useState<SortOption>("default");
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [page, setPage] = useState(1);

  const sortedProducts = useMemo(() => {
    const products = productsQuery.data ?? [];
    const sorted = [...products];
    if (sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [productsQuery.data, sort]);

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const pageItems = sortedProducts.slice(pageStart, pageStart + pageSize);

  return (
    <>
      <PageBanner backgroundImage="/images/common/common-10.jpg" title="Shop" />

      <ProductToolbar
        pageSize={pageSize}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        rangeEnd={Math.min(pageStart + pageSize, sortedProducts.length)}
        rangeStart={sortedProducts.length === 0 ? 0 : pageStart + 1}
        resultCount={sortedProducts.length}
        sort={sort}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
        onSortChange={(value) => {
          setSort(value);
          setPage(1);
        }}
      />

      <section className="py-16">
        <div className="mx-auto w-[min(1236px,calc(100%-32px))]">
          {productsQuery.isLoading ? (
            <p className="text-center text-muted">Loading products...</p>
          ) : null}
          {productsQuery.isError ? (
            <p className="text-center text-danger">Unable to load products.</p>
          ) : null}

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pageItems.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  thumbnail: product.thumbnail,
                  description: product.shortDescription,
                  price: product.price,
                  priceLabel: formatCurrency(product.price),
                  originalPriceLabel: product.originalPrice
                    ? formatCurrency(product.originalPrice)
                    : undefined,
                  badge: product.badge
                }}
                onAddToCart={(cartProduct) => addToCart(cartProduct)}
              />
            ))}
          </div>

          <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </section>

      <FeatureHighlights />
    </>
  );
}
