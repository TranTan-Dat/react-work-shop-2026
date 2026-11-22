import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useCartStore } from "../features/cart/stores/cart-store";
import { renderApp } from "../test/render";

describe("ProductDetailPage", () => {
  it("renders the product details", async () => {
    renderApp("/shop/asgaard-sofa");

    expect(await screen.findByRole("heading", { level: 1, name: "Asgaard Sofa" })).toBeInTheDocument();
    expect(screen.getByText("Rp 25.000.000")).toBeInTheDocument();
    expect(screen.getByText("SS001")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Related Products" })).toBeInTheDocument();
  });

  it("switches tabs", async () => {
    renderApp("/shop/asgaard-sofa");
    const user = userEvent.setup();

    await screen.findByRole("heading", { level: 1, name: "Asgaard Sofa" });
    expect(screen.getByText("First paragraph.")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Additional Information" }));
    expect(screen.getByText("Frame: solid wood")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Reviews [5]" }));
    expect(screen.getByText("No information yet.")).toBeInTheDocument();
  });

  it("adds the selected quantity to the cart", async () => {
    renderApp("/shop/asgaard-sofa");
    const user = userEvent.setup();

    await screen.findByRole("heading", { level: 1, name: "Asgaard Sofa" });
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByRole("button", { name: "XL" }));
    await user.click(screen.getByRole("button", { name: "Purple" }));
    await user.click(screen.getByRole("button", { name: "Add To Cart" }));

    await waitFor(() => expect(useCartStore.getState().items[0]?.quantity).toBe(2));
  });

  it("changes the main image from thumbnails", async () => {
    renderApp("/shop/asgaard-sofa");
    const user = userEvent.setup();

    await screen.findByRole("heading", { level: 1, name: "Asgaard Sofa" });
    await user.click(screen.getByRole("button", { name: "Show image 1" }));

    expect(screen.getAllByRole("img", { name: "Asgaard Sofa" })[0]).toHaveAttribute("src", "/images/product/product-03.jpg");
  });

  it("falls back to list data when there is no detail record", async () => {
    renderApp("/shop/maya");

    expect(await screen.findByRole("heading", { level: 1, name: "Maya Three Seater" })).toBeInTheDocument();
  });

  it("shows not found for unknown slugs", async () => {
    renderApp("/shop/does-not-exist");

    expect(await screen.findByText("Product not found.")).toBeInTheDocument();
  });
});
