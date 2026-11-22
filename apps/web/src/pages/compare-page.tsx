import { useState } from "react";
import { Link } from "react-router";
import { routes } from "../app/config";
import { Container } from "../components/container";
import { ErrorMessage } from "../components/query-state";
import { Rating } from "../components/rating";
import { useAddToCart } from "../features/cart/hooks/use-cart";
import { useCompare } from "../features/compare/hooks/use-compare";
import { reviewCounts } from "../features/compare/spec-data";
import { buildSections } from "../features/compare/utils";
import { useProducts } from "../features/products/hooks/use-shop-products";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";
import { formatPrice } from "../utils/format-price";

const MAX_COLUMNS = 3;

export function ComparePage() {
  const compare = useCompare();
  const products = useProducts();
  const addToCart = useAddToCart();
  const [extraIds, setExtraIds] = useState<number[]>([]);

  if (compare.isLoading) {
    return <div aria-busy="true" className="mx-auto my-24 h-[500px] w-[calc(100%-32px)] max-w-[1240px] animate-pulse bg-beige" />;
  }

  if (compare.isError || !compare.data) {
    return <ErrorMessage message="Unable to load the comparison." onRetry={() => void compare.refetch()} />;
  }

  const baseColumns = compare.data.items.map((item) => ({ ...item, extra: false }));
  const extraColumns = extraIds
    .map((id) => products.data?.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product))
    .map((product) => ({ id: product.id, slug: product.slug, name: product.name, image: product.thumbnail, price: product.price, extra: true }));
  const columns = [...baseColumns, ...extraColumns].slice(0, MAX_COLUMNS);
  const available = (products.data ?? []).filter((product) => !columns.some((column) => column.id === product.id));
  const sections = buildSections(compare.data.comparisonRows, columns.map((column) => column.id));
  const gridCols = { gridTemplateColumns: `minmax(120px,1fr) repeat(${MAX_COLUMNS}, minmax(150px,1fr))` };

  return (
    <>
      <PageBanner title="Product Comparison" trail={[{ label: "Comparison" }]} />

      <Container className="py-12" width={1440}>
        <div className="overflow-x-auto">
          <div className="min-w-[760px] lg:px-8" role="table" aria-label="Product comparison">
            <div className="grid items-start gap-6" role="row" style={gridCols}>
              <div role="columnheader">
                <h2 className="max-w-[200px] text-2xl font-medium leading-9">Go to Product page for more Products</h2>
                <Link className="mt-3 inline-block border-b border-subtle pb-0.5 text-subtle" to={routes.shop}>
                  View More
                </Link>
              </div>
              {columns.map((column) => {
                const rating = products.data?.find((product) => product.id === column.id)?.rating ?? 4.5;
                return (
                  <div key={column.id} role="columnheader">
                    <Link className="grid h-[200px] place-items-center rounded-[10px] bg-beige" to={routes.product(column.slug)}>
                      <img alt={column.name} className="max-h-[160px] max-w-[85%] object-contain" src={column.image} />
                    </Link>
                    <h3 className="mt-3 text-2xl font-medium">{column.name}</h3>
                    <p className="font-medium">{formatPrice(column.price)}</p>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="font-medium">{rating}</span>
                      <Rating value={rating} />
                      {reviewCounts[column.id] ? (
                        <span className="border-l border-subtle pl-3 text-[13px] text-subtle">{reviewCounts[column.id]} Review</span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
              {columns.length < MAX_COLUMNS ? (
                <div className="col-span-full lg:col-span-1 lg:col-start-4" role="columnheader">
                  <h3 className="text-2xl font-semibold">Add A Product</h3>
                  <select
                    aria-label="Choose a Product"
                    className="mt-3 h-10 w-full max-w-[250px] rounded-[5px] bg-brand px-3 text-sm font-medium text-white"
                    onChange={(event) => {
                      const id = Number(event.target.value);
                      if (id) setExtraIds((ids) => [...ids, id]);
                    }}
                    value=""
                  >
                    <option value="">Choose a Product</option>
                    {available.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
            </div>

            <div className="mt-12 border-t border-line">
              {sections.map((section) => (
                <section aria-label={section.title} className="py-8" key={section.title}>
                  <h3 className="mb-4 text-[28px] font-medium leading-[35px]">{section.title}</h3>
                  {section.rows.map((row) => (
                    <div className="grid items-center gap-6 py-[17px]" key={row.label} role="row" style={gridCols}>
                      <div className="text-xl" role="rowheader">
                        {row.label}
                      </div>
                      {columns.map((column, index) => (
                        <div className="text-xl" key={column.id} role="cell">
                          {row.values[index] ?? "—"}
                        </div>
                      ))}
                    </div>
                  ))}
                </section>
              ))}

              <div className="grid gap-6 pb-4" style={gridCols}>
                <div />
                {columns.map((column) => (
                  <div key={column.id}>
                    <button
                      className="h-16 w-full max-w-[215px] bg-brand text-xl text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
                      disabled={addToCart.isPending}
                      onClick={() =>
                        addToCart.mutate({ productId: column.id, slug: column.slug, name: column.name, image: column.image, price: column.price })
                      }
                      type="button"
                    >
                      Add To Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
      <FeatureBar />
    </>
  );
}
