import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { CartItem } from "../../../stores/cart-store";
import { CartTable } from "./cart-table";

const items: CartItem[] = [
  {
    productId: 1,
    slug: "asgaard-sofa",
    name: "Asgaard Sofa",
    image: "/images/product/product-01.png",
    price: 25000000,
    quantity: 1
  }
];

describe("CartTable", () => {
  it("shows an empty-cart message when there are no items", () => {
    render(<CartTable items={[]} onQuantityChange={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });

  it("renders each item's name, price, and subtotal", () => {
    render(<CartTable items={items} onQuantityChange={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getAllByText("Asgaard Sofa").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Rp 25.000.000").length).toBeGreaterThan(0);
  });

  it("calls onRemove with the product id when Delete is clicked", async () => {
    const onRemove = vi.fn();
    render(<CartTable items={items} onQuantityChange={vi.fn()} onRemove={onRemove} />);
    const deleteButtons = screen.getAllByRole("button", { name: "Remove Asgaard Sofa" });
    await userEvent.click(deleteButtons[0]!);
    expect(onRemove).toHaveBeenCalledWith(1);
  });

  it("calls onQuantityChange when the quantity stepper is used", async () => {
    const onQuantityChange = vi.fn();
    render(<CartTable items={items} onQuantityChange={onQuantityChange} onRemove={vi.fn()} />);
    const incrementButtons = screen.getAllByLabelText("Increase quantity");
    await userEvent.click(incrementButtons[0]!);
    expect(onQuantityChange).toHaveBeenCalledWith(1, 2);
  });
});
