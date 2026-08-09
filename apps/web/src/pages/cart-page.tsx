import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getCart } from "../api/cart";
import { CartTable } from "../features/cart/components/cart-table";
import { CartTotals } from "../features/cart/components/cart-totals";
import { useCartSync } from "../features/cart/hooks/use-cart-sync";
import { FeatureHighlights } from "../layout/feature-highlights";
import { PageBanner } from "../layout/page-banner";
import { getCartSubtotal, useCartStore } from "../stores/cart-store";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const seedFromServer = useCartStore((state) => state.seedFromServer);
  const { syncUpdate, syncRemove } = useCartSync();

  const cartQuery = useQuery({ queryKey: ["cart"], queryFn: getCart });

  useEffect(() => {
    if (!cartQuery.data) {
      return;
    }
    seedFromServer(
      cartQuery.data.items.map((item) => ({
        productId: item.productId,
        slug: item.slug,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity
      }))
    );
  }, [cartQuery.data, seedFromServer]);

  const subtotal = getCartSubtotal(items);

  return (
    <>
      <PageBanner backgroundImage="/images/common/banner-shelf.jpg" title="Cart" />

      <section className="py-16">
        <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-8 lg:grid-cols-[1fr_393px]">
          <CartTable
            items={items}
            onQuantityChange={(productId, quantity) => {
              setQuantity(productId, quantity);
              syncUpdate(String(productId), quantity);
            }}
            onRemove={(productId) => {
              removeItem(productId);
              syncRemove(String(productId));
            }}
          />
          <CartTotals subtotal={subtotal} />
        </div>
      </section>

      <FeatureHighlights />
    </>
  );
}
