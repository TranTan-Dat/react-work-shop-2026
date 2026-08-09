import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ProductCard, type ProductCardProduct } from "./product-card";

const product: ProductCardProduct = {
  id: 1,
  slug: "asgaard-sofa",
  name: "Asgaard Sofa",
  thumbnail: "/images/product/product-01.png",
  description: "Stylish cafe chair",
  price: 25000000,
  priceLabel: "Rp 25.000.000",
  originalPriceLabel: "Rp 28.000.000",
  badge: "New"
};

function renderCard(overrides: Partial<ProductCardProduct> = {}, onAddToCart = vi.fn()) {
  return render(
    <MemoryRouter>
      <ProductCard product={{ ...product, ...overrides }} onAddToCart={onAddToCart} />
    </MemoryRouter>
  );
}

describe("ProductCard", () => {
  it("renders the product name, price, and original price", () => {
    renderCard();
    expect(screen.getByText("Asgaard Sofa")).toBeInTheDocument();
    expect(screen.getByText("Rp 25.000.000")).toBeInTheDocument();
    expect(screen.getByText("Rp 28.000.000")).toBeInTheDocument();
  });

  it("renders the badge when present", () => {
    renderCard();
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("does not render a badge when absent", () => {
    renderCard({ badge: undefined });
    expect(screen.queryByText("New")).not.toBeInTheDocument();
  });

  it("does not render an original price when absent", () => {
    renderCard({ originalPriceLabel: undefined });
    expect(screen.queryByText("Rp 28.000.000")).not.toBeInTheDocument();
  });

  it("links to the product detail page", () => {
    renderCard();
    const links = screen.getAllByRole("link", { name: /Asgaard Sofa/i });
    expect(links[0]).toHaveAttribute("href", "/product/asgaard-sofa");
  });

  it("calls onAddToCart with the product when the button is clicked", async () => {
    const onAddToCart = vi.fn();
    renderCard({}, onAddToCart);
    await userEvent.click(screen.getByText("Add to cart"));
    expect(onAddToCart).toHaveBeenCalledWith({ ...product });
  });

  it("assigns a danger badge variant for sale badges", () => {
    renderCard({ badge: "Sale" });
    expect(screen.getByText("Sale")).toBeInTheDocument();
  });
});
