import { describe, expect, it, vi } from "vitest";
import { dummyJsonClient } from "../services/dummyjson-client";
import { getProductBySlug, getProducts } from "./products";
import type { Product, ProductDetail } from "../types/product";

vi.mock("../services/dummyjson-client", () => ({
  dummyJsonClient: { get: vi.fn() }
}));

const products: Product[] = [
  {
    id: 1,
    slug: "asgaard-sofa",
    name: "Asgaard Sofa",
    category: "sofa",
    price: 25000000,
    originalPrice: 28000000,
    thumbnail: "/images/product/product-01.png",
    badge: "New",
    rating: 4.8,
    shortDescription: "Modern upholstered sofa.",
    tags: ["featured", "sofa"]
  },
  {
    id: 2,
    slug: "outdoor-sofa-set",
    name: "Outdoor Sofa Set",
    category: "outdoor",
    price: 32000000,
    thumbnail: "/images/product/product-02.png",
    rating: 4.7,
    shortDescription: "Weather-ready seating.",
    tags: ["outdoor"]
  },
  {
    id: 3,
    slug: "maya-three-seater",
    name: "Maya Three Seater",
    category: "sofa",
    price: 22900000,
    thumbnail: "/images/product/product-06.png",
    rating: 4.6,
    shortDescription: "Balanced proportions and deep cushions.",
    tags: ["sofa", "three-seater"]
  }
];

const richDetail: ProductDetail = {
  id: 1,
  slug: "asgaard-sofa",
  name: "Asgaard Sofa",
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Asgaard Sofa" }],
  category: "Sofa",
  price: 25000000,
  priceText: "Rp 25.000.000",
  originalPrice: 28000000,
  rating: 4.8,
  ratingCount: 5,
  reviewLabel: "5 Customer Review",
  shortDescription: "Setting the bar as one of the loudest speakers in its class.",
  gallery: { active: "/images/product/product-01.png", thumbnails: ["/images/product/product-01.png"] },
  sizes: [{ label: "L", value: "l", selected: true }],
  colors: [{ name: "Black", value: "#000000", selected: true }],
  quantity: { default: 1, min: 1, max: 10 },
  meta: { sku: "SS001", category: "Sofas", tags: ["Sofa"] },
  share: [{ platform: "facebook", label: "Facebook" }],
  tabs: [{ key: "description", label: "Description", active: true, content: ["..."] }],
  detailImages: ["/images/product/product-08.png"],
  relatedProducts: []
};

function mockClient(path: string) {
  vi.mocked(dummyJsonClient.get).mockImplementation((url) => {
    if (url === "/c/abbb-80dc-4582-8e14") {
      return Promise.resolve({ items: products, total: products.length });
    }
    if (url === "/c/feb3-066a-4263-88a8") {
      return Promise.resolve({ items: [richDetail] });
    }
    throw new Error(`Unexpected path: ${path}`);
  });
}

describe("getProducts", () => {
  it("returns the product list", async () => {
    mockClient("/c/abbb-80dc-4582-8e14");
    const result = await getProducts();
    expect(result).toEqual(products);
  });
});

describe("getProductBySlug", () => {
  it("returns the rich detail record when one exists for the slug", async () => {
    mockClient("");
    const result = await getProductBySlug("asgaard-sofa");
    expect(result).toBe(richDetail);
  });

  it("builds a fallback detail from the basic product when no rich record exists", async () => {
    mockClient("");
    const result = await getProductBySlug("maya-three-seater");

    expect(result.name).toBe("Maya Three Seater");
    expect(result.priceText).toBe("Rp 22.900.000");
    expect(result.breadcrumb).toEqual([
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: "Maya Three Seater" }
    ]);
    expect(result.sizes).toEqual([]);
    expect(result.colors).toEqual([]);
    expect(result.tabs.map((tab) => tab.key)).toEqual([
      "description",
      "additional-information",
      "reviews"
    ]);
  });

  it("derives related products from same-category items, excluding itself", async () => {
    mockClient("");
    const result = await getProductBySlug("maya-three-seater");

    expect(result.relatedProducts).toHaveLength(1);
    expect(result.relatedProducts[0]).toMatchObject({
      slug: "asgaard-sofa",
      priceText: "Rp 25.000.000",
      originalPriceText: "Rp 28.000.000"
    });
  });

  it("throws when the slug matches no product at all", async () => {
    mockClient("");
    await expect(getProductBySlug("does-not-exist")).rejects.toThrow("Product not found");
  });
});
