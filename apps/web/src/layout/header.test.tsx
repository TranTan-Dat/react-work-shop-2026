import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "../stores/cart-store";
import { Header } from "./header";

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
});

describe("Header", () => {
  it("does not show a cart badge when the cart is empty", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("shows the total item count as a cart badge", () => {
    useCartStore
      .getState()
      .addItem({ productId: 1, slug: "a", name: "A", image: "/a.png", price: 100 }, 3);
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("toggles the mobile menu open and closed", async () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    const toggle = screen.getByLabelText("Toggle menu");
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile menu after clicking a nav link", async () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    await userEvent.click(screen.getByLabelText("Toggle menu"));
    const mobileShopLinks = screen.getAllByText("Shop");
    await userEvent.click(mobileShopLinks[mobileShopLinks.length - 1]!);
    expect(screen.getByLabelText("Toggle menu")).toHaveAttribute("aria-expanded", "false");
  });
});
