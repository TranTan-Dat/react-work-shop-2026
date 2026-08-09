import { beforeEach, describe, expect, it } from "vitest";
import { getCartItemCount, getCartSubtotal, useCartStore } from "./cart-store";

const product = {
  productId: 1,
  slug: "asgaard-sofa",
  name: "Asgaard Sofa",
  image: "/images/product/product-01.png",
  price: 25000000
};

const otherProduct = {
  productId: 2,
  slug: "outdoor-sofa-set",
  name: "Outdoor Sofa Set",
  image: "/images/product/product-02.png",
  price: 32000000
};

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
});

describe("useCartStore", () => {
  it("starts empty", () => {
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("adds a new item with the given quantity", () => {
    useCartStore.getState().addItem(product, 2);
    expect(useCartStore.getState().items).toEqual([{ ...product, quantity: 2 }]);
  });

  it("defaults quantity to 1 when omitted", () => {
    useCartStore.getState().addItem(product);
    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });

  it("increments quantity when adding an existing product", () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().addItem(product, 2);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0]?.quantity).toBe(3);
  });

  it("removes an item by productId", () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem(otherProduct);
    useCartStore.getState().removeItem(product.productId);
    expect(useCartStore.getState().items).toEqual([{ ...otherProduct, quantity: 1 }]);
  });

  it("updates the quantity of an existing item", () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().setQuantity(product.productId, 5);
    expect(useCartStore.getState().items[0]?.quantity).toBe(5);
  });

  it("removes the item when quantity is set to 0 or below", () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().setQuantity(product.productId, 0);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("clears the cart", () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem(otherProduct);
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toEqual([]);
  });

  describe("seedFromServer", () => {
    it("seeds items on first call when the cart is empty", () => {
      useCartStore.getState().seedFromServer([{ ...product, quantity: 1 }]);
      expect(useCartStore.getState().items).toEqual([{ ...product, quantity: 1 }]);
      expect(useCartStore.getState().hasSeededFromServer).toBe(true);
    });

    it("does not overwrite items the shopper already added", () => {
      useCartStore.getState().addItem(otherProduct, 1);
      useCartStore.getState().seedFromServer([{ ...product, quantity: 1 }]);
      expect(useCartStore.getState().items).toEqual([{ ...otherProduct, quantity: 1 }]);
    });

    it("only seeds once even if called again with an empty cart", () => {
      useCartStore.getState().seedFromServer([{ ...product, quantity: 1 }]);
      useCartStore.getState().clearCart();
      useCartStore.setState({ hasSeededFromServer: true });
      useCartStore.getState().seedFromServer([{ ...otherProduct, quantity: 1 }]);
      expect(useCartStore.getState().items).toEqual([]);
    });
  });
});

describe("getCartSubtotal", () => {
  it("sums price * quantity across items", () => {
    expect(
      getCartSubtotal([
        { ...product, quantity: 2 },
        { ...otherProduct, quantity: 1 }
      ])
    ).toBe(product.price * 2 + otherProduct.price);
  });

  it("returns 0 for an empty cart", () => {
    expect(getCartSubtotal([])).toBe(0);
  });
});

describe("getCartItemCount", () => {
  it("sums quantities across items", () => {
    expect(
      getCartItemCount([
        { ...product, quantity: 2 },
        { ...otherProduct, quantity: 3 }
      ])
    ).toBe(5);
  });

  it("returns 0 for an empty cart", () => {
    expect(getCartItemCount([])).toBe(0);
  });
});
