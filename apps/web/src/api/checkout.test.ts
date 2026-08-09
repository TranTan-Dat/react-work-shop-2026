import { describe, expect, it, vi } from "vitest";
import { dummyJsonClient } from "../services/dummyjson-client";
import { postCheckout } from "./checkout";
import type { CheckoutPayload } from "../types/checkout";

vi.mock("../services/dummyjson-client", () => ({
  dummyJsonClient: { post: vi.fn() }
}));

const payload: CheckoutPayload = {
  firstName: "Ada",
  lastName: "Lovelace",
  country: "vietnam",
  streetAddress: "1 Main St",
  city: "Hanoi",
  province: "",
  zip: "10000",
  phone: "0900000000",
  email: "ada@example.com",
  paymentMethod: "bank-transfer"
};

describe("postCheckout", () => {
  it("posts the checkout payload to the checkout endpoint", async () => {
    const response = {
      success: true,
      orderId: "ORD-1",
      status: "confirmed",
      subtotal: 100,
      shipping: 0,
      tax: 0,
      discount: 0,
      total: 100
    };
    vi.mocked(dummyJsonClient.post).mockResolvedValue(response);

    const result = await postCheckout(payload);

    expect(dummyJsonClient.post).toHaveBeenCalledWith("/c/2bf1-c646-4b04-b713", payload);
    expect(result).toBe(response);
  });
});
