import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { endpoints } from "../app/config";
import { useCartStore } from "../features/cart/stores/cart-store";
import { renderApp } from "../test/render";

const item = { id: "cart-1", productId: 1, slug: "asgaard-sofa", name: "Asgaard Sofa", image: "/a.png", price: 25_000_000, quantity: 2 };

describe("CheckoutPage", () => {
  it("redirects visitors with an empty cart to the shop", async () => {
    renderApp("/checkout");
    expect(await screen.findByText("Your cart is empty.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to shop" })).toBeInTheDocument();
  });

  it("validates required fields", async () => {
    useCartStore.setState({ items: [item] });
    renderApp("/checkout");
    const user = userEvent.setup();

    await user.click(await screen.findByRole("button", { name: "Place order" }));

    expect(await screen.findByText("First name is required")).toBeInTheDocument();
    expect(screen.getByText("Street address is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
  });

  it("submits the order, clears the cart and shows a confirmation", async () => {
    useCartStore.setState({ items: [item] });
    renderApp("/checkout");
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Billing details" });
    expect(screen.getByText("Rp 50.000.000", { selector: "dd.text-2xl" })).toBeInTheDocument();

    await user.type(screen.getByLabelText("First Name"), "Ada");
    await user.type(screen.getByLabelText("Last Name"), "Lovelace");
    await user.type(screen.getByLabelText("Street address"), "1 Main St");
    await user.type(screen.getByLabelText("Town / City"), "Colombo");
    await user.type(screen.getByLabelText("ZIP code"), "10100");
    await user.type(screen.getByLabelText("Phone"), "+94771234567");
    await user.type(screen.getByLabelText("Email address"), "ada@example.com");
    await user.click(screen.getByLabelText("Cash On Delivery"));
    await user.click(screen.getByRole("button", { name: "Place order" }));

    expect(await screen.findByText("Thank you!")).toBeInTheDocument();
    expect(useCartStore.getState().items).toHaveLength(0);

    const { http } = await import("../lib/http");
    expect(vi.mocked(http.post)).toHaveBeenCalledWith(
      endpoints.checkout,
      expect.objectContaining({ total: 50_000_000, items: [{ productId: 1, quantity: 2 }] }),
    );
  });

  it("shows an error when the order fails", async () => {
    const { http } = await import("../lib/http");
    vi.mocked(http.post).mockRejectedValue(new Error("fail"));
    useCartStore.setState({ items: [item] });
    renderApp("/checkout");
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Billing details" });
    await user.type(screen.getByLabelText("First Name"), "Ada");
    await user.type(screen.getByLabelText("Last Name"), "Lovelace");
    await user.type(screen.getByLabelText("Street address"), "1 Main St");
    await user.type(screen.getByLabelText("Town / City"), "Colombo");
    await user.type(screen.getByLabelText("ZIP code"), "10100");
    await user.type(screen.getByLabelText("Phone"), "+94771234567");
    await user.type(screen.getByLabelText("Email address"), "ada@example.com");
    await user.click(screen.getByRole("button", { name: "Place order" }));

    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Unable to place the order"));
    expect(useCartStore.getState().items).toHaveLength(1);
  });
});
