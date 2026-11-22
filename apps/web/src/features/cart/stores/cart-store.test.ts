import { beforeEach, describe, expect, it } from "vitest";
import { getCartCount, getCartSubtotal, useCartStore } from "./cart-store";

const sofa = { productId: 1, slug: "sofa", name: "Sofa", image: "/a.png", price: 100 };

beforeEach(() => {
  useCartStore.setState({ items: [], seeded: false, isOpen: false });
});

describe("cart store", () => {
  it("adds items and merges duplicates", () => {
    const { addItem } = useCartStore.getState();
    addItem(sofa);
    addItem({ ...sofa, quantity: 2 });

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0]?.quantity).toBe(3);
  });

  it("updates quantity and removes when below 1", () => {
    useCartStore.getState().addItem(sofa);
    const id = useCartStore.getState().items[0]!.id;

    useCartStore.getState().updateQuantity(id, 5);
    expect(useCartStore.getState().items[0]?.quantity).toBe(5);

    useCartStore.getState().updateQuantity(id, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("removes and clears", () => {
    const { addItem } = useCartStore.getState();
    addItem(sofa);
    addItem({ ...sofa, productId: 2 });
    useCartStore.getState().removeItem("cart-1");
    expect(useCartStore.getState().items).toHaveLength(1);

    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("seeds only once", () => {
    const seedItem = { ...sofa, id: "cart-9", quantity: 1 };
    useCartStore.getState().seed([seedItem]);
    useCartStore.getState().seed([]);
    expect(useCartStore.getState().items).toEqual([seedItem]);
  });

  it("computes totals", () => {
    const items = [
      { ...sofa, id: "a", quantity: 2 },
      { ...sofa, id: "b", price: 50, quantity: 1 },
    ];
    expect(getCartSubtotal(items)).toBe(250);
    expect(getCartCount(items)).toBe(3);
  });

  it("opens and closes the sidebar", () => {
    useCartStore.getState().openCart();
    expect(useCartStore.getState().isOpen).toBe(true);
    useCartStore.getState().closeCart();
    expect(useCartStore.getState().isOpen).toBe(false);
  });
});
