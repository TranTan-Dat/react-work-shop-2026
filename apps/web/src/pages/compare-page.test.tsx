import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useCartStore } from "../features/cart/stores/cart-store";
import { renderApp } from "../test/render";

describe("ComparePage", () => {
  it("renders products and grouped specifications", async () => {
    renderApp("/compare");

    expect(await screen.findByRole("heading", { name: "Asgaard Sofa" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Outdoor Sofa Set" })).toBeInTheDocument();
    const dimensions = screen.getByRole("region", { name: "Dimensions" });
    expect(within(dimensions).getByText("224 cm")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Warranty" })).toHaveTextContent("2 years");
  });

  it("adds a third product column with placeholders", async () => {
    renderApp("/compare");
    const user = userEvent.setup();

    await screen.findByRole("heading", { name: "Asgaard Sofa" });
    await user.selectOptions(screen.getByLabelText("Choose a Product"), "3");

    expect(await screen.findByRole("heading", { name: "Side View" })).toBeInTheDocument();
    expect(screen.queryByLabelText("Choose a Product")).not.toBeInTheDocument();
    expect(screen.getAllByText("—").length).toBeGreaterThan(0);
  });

  it("adds a compared product to the cart", async () => {
    renderApp("/compare");
    const user = userEvent.setup();

    const [first] = await screen.findAllByRole("button", { name: "Add To Cart" });
    await user.click(first!);

    await screen.findByRole("dialog", { name: "Shopping cart" });
    expect(useCartStore.getState().items[0]?.productId).toBe(1);
  });

  it("shows an error when loading fails", async () => {
    const { http } = await import("../lib/http");
    vi.mocked(http.get).mockRejectedValue(new Error("x"));
    renderApp("/compare");

    expect(await screen.findByText("Unable to load the comparison.")).toBeInTheDocument();
  });
});
