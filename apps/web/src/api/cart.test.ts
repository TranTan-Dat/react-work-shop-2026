import { describe, expect, it, vi } from "vitest";
import { dummyJsonClient } from "../services/dummyjson-client";
import { deleteCartRemove, getCart, patchCartUpdate, postCartAdd } from "./cart";

vi.mock("../services/dummyjson-client", () => ({
  dummyJsonClient: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn()
  }
}));

const cartResponse = {
  items: [],
  subtotal: 0,
  shipping: 0,
  tax: 0,
  discount: 0,
  total: 0
};

describe("cart api", () => {
  it("getCart calls the cart GET endpoint", async () => {
    vi.mocked(dummyJsonClient.get).mockResolvedValue(cartResponse);
    const result = await getCart();
    expect(dummyJsonClient.get).toHaveBeenCalledWith("/c/4758-8939-498e-a12c");
    expect(result).toBe(cartResponse);
  });

  it("postCartAdd posts the payload to the cart-add endpoint", async () => {
    const response = { success: true, message: "Item added to cart", cart: cartResponse };
    vi.mocked(dummyJsonClient.post).mockResolvedValue(response);

    const result = await postCartAdd({ productId: 1, quantity: 2 });

    expect(dummyJsonClient.post).toHaveBeenCalledWith("/c/0bd3-1de3-4e85-92fb", {
      productId: 1,
      quantity: 2
    });
    expect(result).toBe(response);
  });

  it("patchCartUpdate patches the payload to the cart-update endpoint", async () => {
    const response = { success: true, message: "Cart updated", cart: cartResponse };
    vi.mocked(dummyJsonClient.patch).mockResolvedValue(response);

    const result = await patchCartUpdate({ itemId: "1", quantity: 3 });

    expect(dummyJsonClient.patch).toHaveBeenCalledWith("/c/05e7-d03f-434a-960f", {
      itemId: "1",
      quantity: 3
    });
    expect(result).toBe(response);
  });

  it("deleteCartRemove sends the payload as the request body", async () => {
    const response = { success: true, message: "Item removed", cart: cartResponse };
    vi.mocked(dummyJsonClient.delete).mockResolvedValue(response);

    const result = await deleteCartRemove({ itemId: "1" });

    expect(dummyJsonClient.delete).toHaveBeenCalledWith("/c/dc1d-e752-4dc6-b4f7", {
      data: { itemId: "1" }
    });
    expect(result).toBe(response);
  });
});
