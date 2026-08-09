import { Link } from "react-router";
import { ProductCard } from "../../../components/product-card";
import { parseCurrency } from "../../../lib/format-currency";
import type { RelatedProduct } from "../../../types/product";
import { useAddToCart } from "../../cart/hooks/use-add-to-cart";

type RelatedProductsProps = {
  products: RelatedProduct[];
};

export function RelatedProducts({ products }: RelatedProductsProps) {
  const addToCart = useAddToCart();

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="py-14">
      <div className="mx-auto w-[min(1236px,calc(100%-32px))]">
        <h2 className="mb-8 text-center text-4xl font-medium text-dark">Related Products</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                thumbnail: product.thumbnail,
                price: parseCurrency(product.priceText),
                priceLabel: product.priceText,
                originalPriceLabel: product.originalPriceText,
                badge: product.badge
              }}
              onAddToCart={(cartProduct) => addToCart(cartProduct)}
            />
          ))}
        </div>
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
