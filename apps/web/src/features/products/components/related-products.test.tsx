import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { postCartAdd } from "../../../api/cart";
import { useCartStore } from "../../../stores/cart-store";
import type { RelatedProduct } from "../../../types/product";
import { RelatedProducts } from "./related-products";

vi.mock("../../../api/cart", () => ({
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

const products: RelatedProduct[] = [
  {
    id: 6,
    slug: "maya-three-seater",
    name: "Maya Three Seater",
    priceText: "Rp 22.900.000",
    originalPriceText: "Rp 24.900.000",
    thumbnail: "/images/product/product-06.png",
    badge: "Trending"
  }
];

function renderRelated(items: RelatedProduct[]) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <RelatedProducts products={items} />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
  vi.mocked(postCartAdd).mockResolvedValue({} as never);
});

describe("RelatedProducts", () => {
  it("renders nothing when there are no products", () => {
    const { container } = renderRelated([]);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders each related product", () => {
    renderRelated(products);
    expect(screen.getByText("Maya Three Seater")).toBeInTheDocument();
    expect(screen.getByText("Rp 22.900.000")).toBeInTheDocument();
  });

  it("renders a Show More link to the shop page", () => {
    renderRelated(products);
    expect(screen.getByRole("link", { name: "Show More" })).toHaveAttribute("href", "/shop");
  });

  it("adds the correct numeric price to the cart when clicked", async () => {
    renderRelated(products);
    await userEvent.click(screen.getByText("Add to cart"));
    expect(useCartStore.getState().items).toEqual([
      {
        productId: 6,
        slug: "maya-three-seater",
        name: "Maya Three Seater",
        image: "/images/product/product-06.png",
        price: 22900000,
        quantity: 1
      }
    ]);
  });
});
