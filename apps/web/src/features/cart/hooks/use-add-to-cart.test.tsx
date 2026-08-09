import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { act } from "react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { postCartAdd } from "../../../api/cart";
import { useCartStore } from "../../../stores/cart-store";
import { useAddToCart } from "./use-add-to-cart";

vi.mock("../../../api/cart", () => ({
  postCartAdd: vi.fn(),
  patchCartUpdate: vi.fn(),
  deleteCartRemove: vi.fn()
}));

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
  vi.mocked(postCartAdd).mockResolvedValue({} as never);
});

describe("useAddToCart", () => {
  it("adds the product to the cart store and syncs with the server", async () => {
    const { result } = renderHook(() => useAddToCart(), { wrapper });

    act(() => {
      result.current(
        {
          id: 1,
          slug: "asgaard-sofa",
          name: "Asgaard Sofa",
          thumbnail: "/images/product/product-01.png",
          price: 25000000,
          priceLabel: "Rp 25.000.000"
        },
        2
      );
    });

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

    await waitFor(() => {
      expect(vi.mocked(postCartAdd).mock.calls[0]?.[0]).toEqual({ productId: 1, quantity: 2 });
    });
  });
});
