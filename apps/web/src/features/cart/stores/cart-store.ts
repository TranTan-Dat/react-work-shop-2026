import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "../types";

type NewCartItem = Omit<CartItem, "id" | "quantity"> & { quantity?: number };

type CartState = {
  items: CartItem[];
  /** True once the initial mock cart has been loaded (or the user changed the cart). */
  seeded: boolean;
  isOpen: boolean;
  seed: (items: CartItem[]) => void;
  addItem: (item: NewCartItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
};

export const MAX_QUANTITY = 99;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      seeded: false,
      isOpen: false,
      seed: (items) =>
        set((state) => (state.seeded ? state : { items, seeded: true })),
      addItem: ({ quantity = 1, ...item }) =>
        set((state) => {
          const existing = state.items.find((entry) => entry.productId === item.productId);

          if (existing) {
            return {
              seeded: true,
              items: state.items.map((entry) =>
                entry.id === existing.id
                  ? { ...entry, quantity: Math.min(MAX_QUANTITY, entry.quantity + quantity) }
                  : entry,
              ),
            };
          }

          return {
            seeded: true,
            items: [
              ...state.items,
              { ...item, id: `cart-${item.productId}`, quantity: Math.min(MAX_QUANTITY, quantity) },
            ],
          };
        }),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          seeded: true,
          items:
            quantity < 1
              ? state.items.filter((entry) => entry.id !== id)
              : state.items.map((entry) =>
                  entry.id === id ? { ...entry, quantity: Math.min(MAX_QUANTITY, quantity) } : entry,
                ),
        })),
      removeItem: (id) =>
        set((state) => ({ seeded: true, items: state.items.filter((entry) => entry.id !== id) })),
      clear: () => set({ items: [], seeded: true }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    {
      name: "furniro-cart",
      partialize: (state) => ({ items: state.items, seeded: state.seeded }),
    },
  ),
);

export function getCartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
