import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { deleteCartItem, getCart, patchCartItem, postCartAdd } from "../api/cart-api";
import { getCartCount, getCartSubtotal, useCartStore } from "../stores/cart-store";
import type { CartItem } from "../types";

/** Loads the mock cart once so a fresh visitor sees the seeded items from the API. */
export function useCartSeed() {
  const seeded = useCartStore((state) => state.seeded);
  const seed = useCartStore((state) => state.seed);

  const query = useQuery({
    queryKey: ["cart", "seed"],
    queryFn: getCart,
    enabled: !seeded,
  });

  useEffect(() => {
    if (query.data) {
      seed(
        query.data.items.map(({ id, productId, slug, name, image, price, quantity }) => ({
          id,
          productId,
          slug,
          name,
          image,
          price,
          quantity,
        })),
      );
    }
  }, [query.data, seed]);

  return query;
}

export function useCart() {
  const items = useCartStore(useShallow((state) => state.items));

  return {
    items,
    count: getCartCount(items),
    subtotal: getCartSubtotal(items),
  };
}

export function useAddToCart() {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  return useMutation({
    mutationFn: async (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => {
      await postCartAdd({ productId: item.productId, quantity: item.quantity ?? 1 });
      return item;
    },
    onSuccess: (item) => {
      addItem(item);
      openCart();
    },
  });
}

export function useUpdateCartItem() {
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  return useMutation({
    mutationFn: async (input: { id: string; quantity: number }) => {
      await patchCartItem(input);
      return input;
    },
    onSuccess: ({ id, quantity }) => updateQuantity(id, quantity),
  });
}

export function useRemoveCartItem() {
  const removeItem = useCartStore((state) => state.removeItem);

  return useMutation({
    mutationFn: async (id: string) => {
      await deleteCartItem();
      return id;
    },
    onSuccess: (id) => removeItem(id),
  });
}
