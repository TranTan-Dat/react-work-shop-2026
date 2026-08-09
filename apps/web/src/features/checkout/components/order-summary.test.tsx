import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CartItem } from "../../../stores/cart-store";
import { OrderSummary } from "./order-summary";

const items: CartItem[] = [
  {
    productId: 1,
    slug: "asgaard-sofa",
    name: "Asgaard Sofa",
    image: "/images/product/product-01.png",
    price: 25000000,
    quantity: 1
  },
  {
    productId: 7,
    slug: "stuart-sofa",
    name: "Stuart Sofa",
    image: "/images/product/product-07.png",
    price: 21400000,
    quantity: 1
  }
];

describe("OrderSummary", () => {
  it("renders each line item with quantity and subtotal", () => {
    render(<OrderSummary items={items} subtotal={46400000} />);
    expect(screen.getByText(/Asgaard Sofa/)).toBeInTheDocument();
    expect(screen.getByText(/Stuart Sofa/)).toBeInTheDocument();
    expect(screen.getAllByText("Rp 46.400.000")).toHaveLength(2);
  });
});
