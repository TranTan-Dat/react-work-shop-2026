import type { ProductCardProduct } from "../../../components/product-card";
import { useCartStore } from "../../../stores/cart-store";
import { useCartSync } from "./use-cart-sync";

export function useAddToCart() {
  const addItem = useCartStore((state) => state.addItem);
  const { syncAdd } = useCartSync();

  return (product: ProductCardProduct, quantity = 1) => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.thumbnail,
        price: product.price
      },
      quantity
    );
    syncAdd(product.id, quantity);
  };
}
