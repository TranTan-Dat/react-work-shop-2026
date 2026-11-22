import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useCartStore } from "../features/cart/stores/cart-store";
import { renderApp } from "../test/render";

const item = { id: "cart-1", productId: 1, slug: "asgaard-sofa", name: "Asgaard Sofa", image: "/a.png", price: 25_000_000, quantity: 1 };

describe("CartPage", () => {
  it("shows an empty state", async () => {
    renderApp("/cart");
    expect(await screen.findByText("Your cart is empty.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Continue shopping" })).toHaveAttribute("href", "/shop");
  });

  it("seeds the cart from the API for first-time visitors", async () => {
    useCartStore.setState({ items: [], seeded: false });
    renderApp("/cart");

    await waitFor(() => expect(useCartStore.getState().items).toHaveLength(2));
    expect(useCartStore.getState().items[1]?.quantity).toBe(2);
  });

  it("lists items, totals and updates the quantity", async () => {
    useCartStore.setState({ items: [item] });
    renderApp("/cart");
    const user = userEvent.setup();

    const totals = await screen.findByRole("region", { name: "Cart totals" });
    expect(within(totals).getAllByText("Rp 25.000.000")).toHaveLength(2);

    const input = screen.getAllByLabelText("Quantity of Asgaard Sofa")[0]!;
    await user.clear(input);
    await user.type(input, "3");

    await waitFor(() => expect(within(totals).getAllByText("Rp 75.000.000")).toHaveLength(2));
  });

  it("removes an item", async () => {
    useCartStore.setState({ items: [item] });
    renderApp("/cart");
    const user = userEvent.setup();

    const [remove] = await screen.findAllByRole("button", { name: "Remove Asgaard Sofa" });
    await user.click(remove!);

    expect(await screen.findByText("Your cart is empty.")).toBeInTheDocument();
  });

  it("links to checkout", async () => {
    useCartStore.setState({ items: [item] });
    renderApp("/cart");

    expect(await screen.findByRole("link", { name: "Check Out" })).toHaveAttribute("href", "/checkout");
  });
});
