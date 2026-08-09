import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { deleteCartRemove, getCart, patchCartUpdate } from "../api/cart";
import { useCartStore } from "../stores/cart-store";
import { CartPage } from "./cart-page";

vi.mock("../api/cart", () => ({
  getCart: vi.fn(),
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

const serverCart = {
  items: [
    {
      id: "cart-1",
      productId: 1,
      slug: "asgaard-sofa",
      name: "Asgaard Sofa",
      image: "/images/product/product-01.png",
      price: 25000000,
      quantity: 1,
      subtotal: 25000000
    }
  ],
  subtotal: 25000000,
  shipping: 0,
  tax: 0,
  discount: 0,
  total: 25000000
};

function renderCartPage() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
  vi.mocked(patchCartUpdate).mockResolvedValue({} as never);
  vi.mocked(deleteCartRemove).mockResolvedValue({} as never);
});

describe("CartPage", () => {
  it("shows an empty-cart message before seeding resolves with no items", async () => {
    vi.mocked(getCart).mockResolvedValue({ ...serverCart, items: [] });
    renderCartPage();
    expect(await screen.findByText("Your cart is empty.")).toBeInTheDocument();
  });

  it("seeds the cart from the server on first visit", async () => {
    vi.mocked(getCart).mockResolvedValue(serverCart);
    renderCartPage();
    expect(await screen.findAllByText("Asgaard Sofa")).not.toHaveLength(0);
    expect(useCartStore.getState().hasSeededFromServer).toBe(true);
  });

  it("does not overwrite an existing local cart with the server seed", async () => {
    useCartStore
      .getState()
      .addItem(
        { productId: 9, slug: "local-item", name: "Local Item", image: "/x.png", price: 1000 },
        1
      );
    vi.mocked(getCart).mockResolvedValue(serverCart);
    renderCartPage();

    expect(await screen.findAllByText("Local Item")).not.toHaveLength(0);
    expect(screen.queryByText("Asgaard Sofa")).not.toBeInTheDocument();
  });

  it("removes an item and syncs the removal", async () => {
    vi.mocked(getCart).mockResolvedValue(serverCart);
    renderCartPage();
    const deleteButtons = await screen.findAllByRole("button", { name: "Remove Asgaard Sofa" });

    await userEvent.click(deleteButtons[0]!);

    expect(useCartStore.getState().items).toEqual([]);
    await waitFor(() => {
      expect(vi.mocked(deleteCartRemove).mock.calls[0]?.[0]).toEqual({ itemId: "1" });
    });
  });
});
