import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = {
  ids: number[];
  toggle: (id: number) => void;
  has: (id: number) => boolean;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({ ids: state.ids.includes(id) ? state.ids.filter((item) => item !== id) : [...state.ids, id] })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "furniro-wishlist" },
  ),
);
