import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { getProducts } from "../../api/products";
import { HomePage } from "./home-page";

vi.mock("../../api/products", () => ({
  getProducts: vi.fn(),
  getProductBySlug: vi.fn()
}));

describe("HomePage", () => {
  it("renders all home sections", async () => {
    vi.mocked(getProducts).mockResolvedValue([]);
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </QueryClientProvider>
    );

    expect(screen.getByText("Discover Our New Collection")).toBeInTheDocument();
    expect(screen.getByText("Browse The Range")).toBeInTheDocument();
    expect(screen.getByText("Our Products")).toBeInTheDocument();
    expect(screen.getByText("50+ Beautiful rooms inspiration")).toBeInTheDocument();
    expect(screen.getByText("#FuniroFurniture")).toBeInTheDocument();
  });
});
