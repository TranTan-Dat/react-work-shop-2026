import "@testing-library/jest-dom/vitest";
import { cleanup, configure } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { endpoints } from "../app/config";
import { useCartStore } from "../features/cart/stores/cart-store";
import { categories, compare, detail, postDetails, posts, products, seedCart } from "./fixtures";

// The first test in each page file pays the cold module-load and first-render cost, which
// can exceed the 1s default on slower machines/CI. Give async queries more headroom.
configure({ asyncUtilTimeout: 5000 });

vi.mock("../lib/http", () => ({
  http: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

const responses: Record<string, unknown> = {
  [endpoints.products]: { items: products, total: products.length },
  [endpoints.categories]: { items: categories },
  [endpoints.productDetails]: { items: [detail] },
  [endpoints.cart]: seedCart,
  [endpoints.posts]: { items: posts },
  [endpoints.postDetails]: { items: postDetails },
  [endpoints.compare]: compare,
};

beforeEach(async () => {
  const { http } = await import("../lib/http");
  vi.mocked(http.get).mockImplementation(async (path: string) => responses[path] ?? {});
  vi.mocked(http.post).mockResolvedValue({});
  vi.mocked(http.patch).mockResolvedValue({});
  vi.mocked(http.delete).mockResolvedValue({});
  window.scrollTo = vi.fn();
  localStorage.clear();
  useCartStore.setState({ items: [], seeded: true, isOpen: false });
});

afterEach(() => {
  cleanup();
});
