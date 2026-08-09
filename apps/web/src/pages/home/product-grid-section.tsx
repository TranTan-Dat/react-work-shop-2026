import { Link } from "react-router";
import { ProductCard } from "../../components/product-card";
import { useAddToCart } from "../../features/cart/hooks/use-add-to-cart";
import { useProducts } from "../../features/products/hooks/use-products";
import { formatCurrency } from "../../lib/format-currency";

export function ProductGridSection() {
  const productsQuery = useProducts();
  const addToCart = useAddToCart();

  return (
    <section className="pb-16">
      <div className="mx-auto w-[min(1236px,calc(100%-32px))]">
        <h2 className="mb-8 text-center text-[40px] font-bold text-dark">Our Products</h2>

        {productsQuery.isLoading ? (
          <p className="text-center text-muted">Loading products...</p>
        ) : null}

        {productsQuery.isError ? (
          <p className="text-center text-danger">Unable to load products.</p>
        ) : null}

        {productsQuery.data ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {productsQuery.data.map((product) => (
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
        ) : null}

        <div className="mt-8 text-center">
          <Link
            className="inline-flex border border-brand px-[78px] py-3 font-semibold text-brand hover:bg-brand hover:text-white"
            to="/shop"
          >
            Show More
          </Link>
        </div>
      </div>
    </section>
  );
}
