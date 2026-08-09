import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { getCategories } from "../../../api/categories";
import { useCategories } from "./use-categories";

vi.mock("../../../api/categories", () => ({
  getCategories: vi.fn()
}));

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

describe("useCategories", () => {
  it("resolves with the category list", async () => {
    const categories = [{ id: 1, slug: "sofa", name: "Sofa", productCount: 6 }];
    vi.mocked(getCategories).mockResolvedValue(categories);

    const { result } = renderHook(() => useCategories(), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(categories);
  });
});
