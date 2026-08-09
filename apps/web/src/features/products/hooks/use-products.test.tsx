import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { getProducts } from "../../../api/products";
import { useProducts } from "./use-products";

vi.mock("../../../api/products", () => ({
  getProducts: vi.fn(),
  getProductBySlug: vi.fn()
}));

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

describe("useProducts", () => {
  it("resolves with the product list", async () => {
    const products = [{ id: 1, slug: "a", name: "A" }];
    vi.mocked(getProducts).mockResolvedValue(products as never);

    const { result } = renderHook(() => useProducts(), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(products);
  });
});
