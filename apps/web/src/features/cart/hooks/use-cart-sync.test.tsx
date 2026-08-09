import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { act } from "react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { deleteCartRemove, patchCartUpdate, postCartAdd } from "../../../api/cart";
import { useCartSync } from "./use-cart-sync";

vi.mock("../../../api/cart", () => ({
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

describe("useCartSync", () => {
  it("calls postCartAdd via syncAdd", async () => {
    vi.mocked(postCartAdd).mockResolvedValue({} as never);
    const { result } = renderHook(() => useCartSync(), { wrapper });

    act(() => result.current.syncAdd(1, 2));

    await waitFor(() => {
      expect(vi.mocked(postCartAdd).mock.calls[0]?.[0]).toEqual({ productId: 1, quantity: 2 });
    });
  });

  it("calls patchCartUpdate via syncUpdate", async () => {
    vi.mocked(patchCartUpdate).mockResolvedValue({} as never);
    const { result } = renderHook(() => useCartSync(), { wrapper });

    act(() => result.current.syncUpdate("1", 5));

    await waitFor(() => {
      expect(vi.mocked(patchCartUpdate).mock.calls[0]?.[0]).toEqual({ itemId: "1", quantity: 5 });
    });
  });

  it("calls deleteCartRemove via syncRemove", async () => {
    vi.mocked(deleteCartRemove).mockResolvedValue({} as never);
    const { result } = renderHook(() => useCartSync(), { wrapper });

    act(() => result.current.syncRemove("1"));

    await waitFor(() => {
      expect(vi.mocked(deleteCartRemove).mock.calls[0]?.[0]).toEqual({ itemId: "1" });
    });
  });
});
