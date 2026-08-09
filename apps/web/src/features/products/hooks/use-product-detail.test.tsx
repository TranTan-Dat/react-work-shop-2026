import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { getProductBySlug } from "../../../api/products";
import { useProductDetail } from "./use-product-detail";

vi.mock("../../../api/products", () => ({
  getProducts: vi.fn(),
  getProductBySlug: vi.fn()
}));

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

describe("useProductDetail", () => {
  it("fetches the product for the given slug", async () => {
    const detail = { id: 1, slug: "asgaard-sofa", name: "Asgaard Sofa" };
    vi.mocked(getProductBySlug).mockResolvedValue(detail as never);

    const { result } = renderHook(() => useProductDetail("asgaard-sofa"), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getProductBySlug).toHaveBeenCalledWith("asgaard-sofa");
    expect(result.current.data).toEqual(detail);
  });

  it("stays disabled when no slug is provided", () => {
    const { result } = renderHook(() => useProductDetail(undefined), { wrapper });
    expect(result.current.fetchStatus).toBe("idle");
    expect(getProductBySlug).not.toHaveBeenCalled();
  });
});
