import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { postCartAdd } from "../api/cart";
import { getProducts } from "../api/products";
import { useCartStore } from "../stores/cart-store";
import { ShopPage } from "./shop-page";

vi.mock("../api/products", () => ({
  getProducts: vi.fn(),
  getProductBySlug: vi.fn()
}));

vi.mock("../api/cart", () => ({
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

const products = Array.from({ length: 3 }, (_, index) => ({
  id: index + 1,
  slug: `product-${index + 1}`,
  name: `Product ${index + 1}`,
  category: "sofa",
  price: (index + 1) * 1000000,
  thumbnail: `/images/product/product-0${index + 1}.png`,
  rating: 4.5,
  shortDescription: "A product.",
  tags: []
}));

function renderShop() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <ShopPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
  vi.mocked(postCartAdd).mockResolvedValue({} as never);
});

describe("ShopPage", () => {
  it("shows the result count and product grid once loaded", async () => {
    vi.mocked(getProducts).mockResolvedValue(products);
    renderShop();

    expect(await screen.findByText("Showing 1-3 of 3 results")).toBeInTheDocument();
    expect(screen.getByText("Product 1")).toBeInTheDocument();
  });

  it("shows a no-results message when the catalog is empty", async () => {
    vi.mocked(getProducts).mockResolvedValue([]);
    renderShop();
    expect(await screen.findByText("No results")).toBeInTheDocument();
  });

  it("sorts products by price when the sort select changes", async () => {
    vi.mocked(getProducts).mockResolvedValue(products);
    renderShop();
    await screen.findByText("Product 1");

    await userEvent.selectOptions(screen.getByLabelText(/Sort by/i), "price-desc");

    const names = screen.getAllByRole("heading", { level: 3 }).map((el) => el.textContent);
    expect(names[0]).toBe("Product 3");
  });

  it("adds a product to the cart from the grid", async () => {
    vi.mocked(getProducts).mockResolvedValue(products);
    renderShop();
    await screen.findByText("Product 1");

    const addButtons = screen.getAllByText("Add to cart");
    await userEvent.click(addButtons[0]!);

    expect(useCartStore.getState().items).toHaveLength(1);
  });
});
