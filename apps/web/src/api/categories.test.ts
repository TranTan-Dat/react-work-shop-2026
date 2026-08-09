import { describe, expect, it, vi } from "vitest";
import { dummyJsonClient } from "../services/dummyjson-client";
import { getCategories } from "./categories";

vi.mock("../services/dummyjson-client", () => ({
  dummyJsonClient: { get: vi.fn() }
}));

describe("getCategories", () => {
  it("fetches categories from the mock endpoint and returns items", async () => {
    const items = [{ id: 1, slug: "sofa", name: "Sofa", productCount: 6 }];
    vi.mocked(dummyJsonClient.get).mockResolvedValue({ items });

    const result = await getCategories();

    expect(dummyJsonClient.get).toHaveBeenCalledWith("/c/796e-8dd2-4c34-8a9c");
    expect(result).toEqual(items);
  });
});
