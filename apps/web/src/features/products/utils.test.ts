import { describe, expect, it } from "vitest";
import type { Product } from "./types";
import { paginate, sortProducts } from "./utils";

const make = (id: number, name: string, price: number): Product => ({
  id,
  slug: name,
  name,
  category: "sofa",
  price,
  thumbnail: "",
  rating: 4,
  shortDescription: "",
  tags: [],
});

const products = [make(1, "b", 30), make(2, "a", 10), make(3, "c", 20)];

describe("sortProducts", () => {
  it("keeps API order by default", () => {
    expect(sortProducts(products, "default").map((p) => p.id)).toEqual([1, 2, 3]);
  });

  it("sorts by price and name without mutating the input", () => {
    expect(sortProducts(products, "price-asc").map((p) => p.id)).toEqual([2, 3, 1]);
    expect(sortProducts(products, "price-desc").map((p) => p.id)).toEqual([1, 3, 2]);
    expect(sortProducts(products, "name").map((p) => p.name)).toEqual(["a", "b", "c"]);
    expect(products.map((p) => p.id)).toEqual([1, 2, 3]);
  });
});

describe("paginate", () => {
  const items = [1, 2, 3, 4, 5];

  it("slices the requested page", () => {
    expect(paginate(items, 2, 2)).toMatchObject({
      items: [3, 4],
      page: 2,
      pageCount: 3,
      from: 3,
      to: 4,
      total: 5,
    });
  });

  it("clamps out-of-range and invalid pages", () => {
    expect(paginate(items, 99, 2).page).toBe(3);
    expect(paginate(items, 0, 2).page).toBe(1);
    expect(paginate(items, Number.NaN, 2).page).toBe(1);
  });

  it("handles empty lists", () => {
    expect(paginate([], 1, 8)).toMatchObject({ items: [], pageCount: 1, from: 0, to: 0 });
  });
});
