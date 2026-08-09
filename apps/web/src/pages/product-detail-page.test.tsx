import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { postCartAdd } from "../api/cart";
import { getProductBySlug } from "../api/products";
import { useCartStore } from "../stores/cart-store";
import type { ProductDetail } from "../types/product";
import { ProductDetailPage } from "./product-detail-page";

vi.mock("../api/products", () => ({
  getProducts: vi.fn(),
  getProductBySlug: vi.fn()
}));

vi.mock("../api/cart", () => ({
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

const detail: ProductDetail = {
  id: 1,
  slug: "asgaard-sofa",
  name: "Asgaard Sofa",
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Asgaard Sofa" }],
  category: "Sofa",
  price: 25000000,
  priceText: "Rp 25.000.000",
  originalPrice: 28000000,
  rating: 4.8,
  ratingCount: 5,
  reviewLabel: "5 Customer Review",
  shortDescription: "Setting the bar as one of the loudest speakers in its class.",
  gallery: {
    active: "/images/product/product-01.png",
    thumbnails: ["/images/product/product-01.png", "/images/product/product-03.jpg"]
  },
  sizes: [
    { label: "L", value: "l", selected: true },
    { label: "XL", value: "xl" }
  ],
  colors: [
    { name: "Black", value: "#000000", selected: true },
    { name: "Gold", value: "#B88E2F" }
  ],
  quantity: { default: 1, min: 1, max: 10 },
  meta: { sku: "SS001", category: "Sofas", tags: ["Sofa", "Chair"] },
  share: [
    { platform: "facebook", label: "Facebook" },
    { platform: "linkedin", label: "LinkedIn" },
    { platform: "twitter", label: "Twitter" }
  ],
  tabs: [
    { key: "description", label: "Description", active: true, content: ["Full description."] },
    { key: "additional-information", label: "Additional Information", content: ["Info."] },
    { key: "reviews", label: "Reviews [5]", content: ["Reviews."] }
  ],
  detailImages: ["/images/product/product-08.png", "/images/product/product-03.jpg"],
  relatedProducts: [
    {
      id: 6,
      slug: "maya-three-seater",
      name: "Maya Three Seater",
      priceText: "Rp 22.900.000",
      thumbnail: "/images/product/product-06.png",
      badge: "Trending"
    }
  ]
};

function renderPage(slug = "asgaard-sofa") {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[`/product/${slug}`]}>
        <Routes>
          <Route element={<ProductDetailPage />} path="/product/:slug" />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
  vi.mocked(postCartAdd).mockResolvedValue({} as never);
});

describe("ProductDetailPage", () => {
  it("shows a loading state, then the product details", async () => {
    vi.mocked(getProductBySlug).mockResolvedValue(detail);
    renderPage();

    expect(screen.getByText("Loading product...")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Asgaard Sofa" })).toBeInTheDocument();
    expect(screen.getByText("Rp 25.000.000")).toBeInTheDocument();
    expect(screen.getByText("5 Customer Review")).toBeInTheDocument();
  });

  it("shows an error message when the product cannot be found", async () => {
    vi.mocked(getProductBySlug).mockRejectedValue(new Error("Product not found"));
    renderPage("unknown-slug");
    expect(await screen.findByText("Product not found.")).toBeInTheDocument();
  });

  it("adds the selected quantity to the cart", async () => {
    vi.mocked(getProductBySlug).mockResolvedValue(detail);
    renderPage();
    await screen.findByRole("heading", { name: "Asgaard Sofa" });

    await userEvent.click(screen.getByLabelText("Increase quantity"));
    await userEvent.click(screen.getByRole("button", { name: "Add To Cart" }));

    await waitFor(() => {
      expect(useCartStore.getState().items).toEqual([
        {
          productId: 1,
          slug: "asgaard-sofa",
          name: "Asgaard Sofa",
          image: "/images/product/product-01.png",
          price: 25000000,
          quantity: 2
        }
      ]);
    });
  });

  it("renders related products", async () => {
    vi.mocked(getProductBySlug).mockResolvedValue(detail);
    renderPage();
    expect(await screen.findByText("Related Products")).toBeInTheDocument();
    expect(screen.getByText("Maya Three Seater")).toBeInTheDocument();
  });
});
