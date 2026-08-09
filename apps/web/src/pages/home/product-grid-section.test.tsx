import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getProducts } from "../../api/products";
import { postCartAdd } from "../../api/cart";
import { useCartStore } from "../../stores/cart-store";
import { ProductGridSection } from "./product-grid-section";

vi.mock("../../api/products", () => ({
  getProducts: vi.fn(),
  getProductBySlug: vi.fn()
}));

vi.mock("../../api/cart", () => ({
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

const products = [
  {
    id: 1,
    slug: "asgaard-sofa",
    name: "Asgaard Sofa",
    category: "sofa",
    price: 25000000,
    originalPrice: 28000000,
    thumbnail: "/images/product/product-01.png",
    badge: "New",
    rating: 4.8,
    shortDescription: "Modern upholstered sofa.",
    tags: ["sofa"]
  }
];

function renderSection() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <ProductGridSection />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
  vi.mocked(postCartAdd).mockResolvedValue({} as never);
});

describe("ProductGridSection", () => {
  it("shows a loading state, then the fetched products", async () => {
    vi.mocked(getProducts).mockResolvedValue(products);
    renderSection();

    expect(screen.getByText("Loading products...")).toBeInTheDocument();
    expect(await screen.findByText("Asgaard Sofa")).toBeInTheDocument();
  });

  it("shows an error message when the fetch fails", async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error("network error"));
    renderSection();
    expect(await screen.findByText("Unable to load products.")).toBeInTheDocument();
  });

  it("adds a product to the cart when Add to cart is clicked", async () => {
    vi.mocked(getProducts).mockResolvedValue(products);
    renderSection();
    await screen.findByText("Asgaard Sofa");

    await userEvent.click(screen.getByText("Add to cart"));

    await waitFor(() => {
      expect(useCartStore.getState().items).toHaveLength(1);
    });
  });
});
